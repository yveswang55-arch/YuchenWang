# 个人网站 GitHub 使用指南

这份指南用当前的 Portfolio V2 更新作为例子，帮助你以后自己查看改动、合并网站，以及添加新的中英文 Experience。

## 先记住六个词

| GitHub 名称 | 可以理解为 | 你需要做什么 |
| --- | --- | --- |
| Repository | 网站的文件夹 | 平时不需要直接修改 |
| Branch | 一份独立修改稿 | 新改动先放这里，不影响正式网站 |
| Commit | 一次保存记录 | 用来说明这一批修改了什么 |
| Pull Request / PR | 修改稿的审核页面 | 在这里看改动、留言和决定是否合并 |
| Checks | 自动检查 | 全部变绿再考虑合并 |
| Merge | 把修改稿放进正式版本 | 只有确认完成后才点击 |

## 你截图里的页面是什么意思

- `main` 是正式版本。
- `codex/portfolio-v2-framework` 是这次 V2 的独立修改稿。
- `All checks have passed` 表示自动检查通过。
- `No conflicts with base branch` 表示可以自动合并。
- `This branch has not been deployed` 不是错误，只表示这个修改稿还没有单独的在线预览地址。
- 在网站仍显示 `Draft` 或我还在修改时，不要点击 `Merge pull request`。

## 怎样审核一次网站更新

1. 打开 PR 页面。
2. 先看 `Conversation`，了解这次为什么修改。
3. 打开 `Files changed`，查看具体改动；绿色代表新增，红色代表删除。
4. 查看 `Checks`，确认所有自动检查都是绿色。
5. 如果有疑问，在 `Add a comment` 中直接用中文留言。
6. 等内容、页面和检查都确认后，再点击 `Merge pull request`。
7. 点击 `Confirm merge` 完成合并。

关闭 PR 不会删除正式网站；它只是放弃这份尚未合并的修改稿。

## 以后怎样添加一条 Experience

Portfolio V2 的 Experience 编辑器会同时收集英文和中文，避免切换语言后出现内容不一致。

1. 打开网站中的 `Experience Draft Editor`。
2. 填写共用信息：
   - `Record ID`：使用小写英文和短横线，例如 `new-company-analytics-internship`。
   - `Experience kind`：选择全职、实习、客户实践项目、研究、领导力等。
   - 开始月份、结束月份和显示顺序。
3. 分别填写英文与中文的角色、机构、概述和关键成果。
4. 确认页面显示 `Valid draft`。
5. 点击 `Create GitHub review issue / 创建审核 Issue`。
6. 在 GitHub 中提交审核 Issue；这一步不会自动更新网站。
7. 由你或 Codex 审核内容并创建 PR。
8. 等 Checks 全部通过、页面确认无误后，再合并 PR。

Delta 的这段经历应选择 `Client practicum / 客户实践项目`，不是普通全职或实习。

## 合并前检查清单

- 英文和中文表达的是同一事实。
- 公司、学校、职位、日期和数字准确。
- 没有把密码、验证码、API Key 或其他私密信息放进 Issue 或 PR。
- Resume 链接可以打开。
- 手机和电脑页面都能正常浏览。
- Checks 全部为绿色。
- PR 没有冲突。

## 如果合并后发现问题

- 小问题：创建一个新的修复分支和 PR。
- 需要整体撤销：在已合并 PR 中使用 `Revert` 创建撤销 PR，再经过检查后合并。
- 不要直接删除 `main` 中的文件，也不要使用来源不明的命令覆盖整个仓库。

## 当前这次 V2 更新

- PR：<https://github.com/yveswang55-arch/YuchenWang/pull/1>
- 正式分支：`main`
- 修改分支：`codex/portfolio-v2-framework`
- 原有主页在审核期间保持不变。
