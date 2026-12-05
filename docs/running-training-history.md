# Running 训练历史维护

作品集只读取 `public/running/history.json`。私人 SQLite、原始 CSV 和设备记录存放在仓库外。现有训练计划及训练统计的数据文件由原模块独立维护。

## 本机录入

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

## 公开快照

新记录默认私有。用 `list` 查 ID，活动使用 ID，汇总使用月份或年份作为参数。

```powershell
node scripts/running-history/cli.mts visibility <活动ID或汇总期间> stats
node scripts/running-history/cli.mts visibility <活动ID> featured
node scripts/running-history/cli.mts export
node scripts/running-history/cli.mts export --write-public
```

- `stats` 允许计入公开统计。活动的日期会标在日历上，单次距离与用时不作为明细公开。
- `featured` 还允许公开该单次活动的日期、类型、距离和用时。私人备注、心率、地点、设备 ID 和内部记录 ID 始终留在 SQLite。
- `private` 撤回该记录的发布许可，下次导出后会从新快照移除。已复制的快照或历史部署仍按各自的版本管理。
- 已有期间汇总重新录入后恢复私有，需要重新核对公开范围。

年度总量优先采用年度汇总，否则采用已公开月份之和。月度总量优先采用该月汇总，否则加总已公开单次。未知月份和次数保留未知，汇总也不会生成虚构的活动日期。年度汇总覆盖年度总量，月度与单次仍可按各自可用数据展示。

`export` 默认预览脱敏快照。核对后再执行 `--write-public`。正式快照为空时，页面显示待发布状态。

## 独立测试

```powershell
node --test scripts/running-history/history.test.mts
npm run typecheck
npm run build
```

测试仅使用 SQLite 内存库或临时目录。
