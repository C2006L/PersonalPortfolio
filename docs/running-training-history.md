# Running 训练历史维护

`public/running/history.json` 封存了截至 2026-12-04 的 Keep 公开数据。它已经包含此前从 Garmin 和华为记录的跑步。2026-12-05 起，新增跑步只从 Garmin Connect 拉取，发布到独立的 `public/running/garmin-activities.json`。

Running 页面读入历史基线，再叠加同一份 Garmin 跑步列表，更新年、月、日、本周和单次详情。首次同步完成前从原来的 4 条 Garmin 补录取数。完成时由增量快照整体接替这 4 条，保留已公开的标题、心率和分段信息。新增活动公开日期、距离、用时和由两者计算的配速。真实 Activity ID 留在私有 SQLite，公开文件只含站点内部 ID。

## Garmin 同步

在具备私有持久化存储的机器上，用 Node.js 24 从仓库根目录运行。通过宿主的受限凭证存储给同步进程注入 `GARMIN_PERSONAL_API_KEY`。Key 留在私有进程环境，换取的令牌留在进程内存。[Garmin 官方认证说明](https://developer.garmin.com/gc-developer-program/personal/personal-faq)

地区按创建 Key 时的 Garmin Connect 网页域名选择。使用 `connect.garmin.cn` 的账号，在运行命令前设置 `$env:GARMIN_REGION = 'cn'`。使用 `connect.garmin.com` 的账号保留默认值，或显式设置 `$env:GARMIN_REGION = 'global'`。换令牌失败时，错误会显示实际使用的 API 主机。

```powershell
node scripts/running-history/garmin-sync.mts preview
node scripts/running-history/garmin-sync.mts sync
node scripts/running-history/garmin-sync.mts rollback
```

- `preview` 读取 API 并显示本批次的计数与尚需核对的候选，保留现有公开文件和同步检查点。候选中的 Activity ID 仅用于本机核对。若有歧义，在仓库之外准备映射 JSON，键为人工 ID（例如 `garmin-2026-12-06`），值为对应 Garmin Activity ID 字符串。用 `preview --matches <文件>` 核验，再以 `sync --matches <文件>` 首次发布。
- `sync` 首次从截止日次日回填，后续从最近成功检查点回看 14 天。用 `sync --backfill` 可重新扫描整个增量期间。训练日按上海日期归属，距离存米，用时取 Garmin 的 `duration`（秒）。按 Garmin 类型目录接收跑步及其子类型。未知类型与非跑步均跳过。重复返回的 Garmin Activity ID 更新同一条记录。[Garmin 活动类型及查询接口](https://github.com/garmin/connect-personal-api-python/blob/main/src/garmin_personal_api/client.py)
- 默认 Garmin 数据库为 `~/.nakitong-private/garmin-sync.sqlite`，可用 `--db` 指定仓库外的文件。同步持有独立 SQLite 写锁，网络错误会有限重试，失败时保留已发布快照，日志输出批次、状态和计数。历史基线变动会阻止已初始化的同步继续发布。
- `rollback` 用上一次有效 Garmin 快照原子替换当前快照。回滚前先暂停定时任务，排查后再恢复。私有活动和增量检查点继续保留。
- 确认线上宿主和发布方式后再安排定时执行。站点在客户端读取同源 `/running/garmin-activities.json`。能独立发布静态文件的部署可更新这份 JSON 并处理 CDN 缓存。仅能整站发布时，按既有流程重新构建与部署。定时频率可从每日一次开始，部署前先跑 `preview` 和一次手动同步。

## 本机历史工具

使用 Node.js 24，在作品集根目录执行。默认数据库是用户目录下的 `.nakitong-private/training-history.sqlite`，也可用 `--db` 指定另一个仓库外的位置。

```powershell
node scripts/running-history/cli.mts --help
node scripts/running-history/cli.mts add-activity --date <YYYY-MM-DD> --distance-m <米> --duration-s <秒> --type <E|M|T|I|R|L|OTHER>
node scripts/running-history/cli.mts add-summary --period <YYYY-MM或YYYY> --distance-m <米> --sessions <次数>
node scripts/running-history/cli.mts import-csv "D:/你的私人目录/runs.csv"
node scripts/running-history/cli.mts list
```

命令中的尖括号表示需要替换的参数。汇总没有可靠训练次数时省略 `--sessions`，可核实的零跑量或零次可以填 0。日期按记录所属的本地训练日填入，站点以周一为日历第一天。

CSV 使用 UTF-8，必需列为 `date,distance_m,duration_s`。可选列为 `type,source,external_id,avg_heart_rate,location,notes`，支持带引号的逗号和换行。来源可标记为 `manual, csv, garmin, huawei, fit, tcx, gpx`。当前导入器识别此 CSV 格式，Garmin、华为原生格式和 FIT／TCX／GPX 解析器待接入。

导入先验证整份 CSV，再在事务内写入。有设备活动 ID 时按来源与 ID 判重，否则按日期、距离、用时和类型判重。同日各项均相同的不同活动可提供各自的来源活动 ID。

## 本机导出预览

新记录默认私有。用 `list` 查 ID，活动使用 ID，汇总使用月份或年份作为参数。

```powershell
node scripts/running-history/cli.mts visibility <活动ID或汇总期间> stats
node scripts/running-history/cli.mts visibility <活动ID> featured
node scripts/running-history/cli.mts export
```

- `stats` 允许计入公开统计。活动的日期会标在日历上，单次距离与用时不作为明细公开。
- `featured` 还允许公开该单次活动的日期、类型、距离和用时。私人备注、心率、地点、设备 ID 和内部记录 ID 始终留在 SQLite。
- `private` 撤回该记录的发布许可，下次导出后会从新快照移除。已复制的快照或历史部署仍按各自的版本管理。
- 已有期间汇总重新录入后恢复私有，需要重新核对公开范围。

年度总量优先采用年度汇总，否则采用已公开月份之和。月度总量优先采用该月汇总，否则加总已公开单次。未知月份和次数保留未知，汇总也不会生成虚构的活动日期。年度汇总覆盖年度总量，月度与单次仍可按各自可用数据展示。

`export` 将脱敏结果预览到终端。历史基线已封存，旧的 `--write-public` 参数会报错。Garmin 同步使用单独的数据库与发布路径。

## 独立测试

```powershell
node --test scripts/running-history/history.test.mts scripts/running-history/garmin.test.mts
npm run typecheck
npm run build
```

测试仅使用 SQLite 内存库或临时目录。
