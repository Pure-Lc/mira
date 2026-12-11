import { showToast } from '../../components/base/toastState.js'
import { getVisibleMessages } from './branches.js'
import { getReplyText } from './reply.js'
import { getSessionDetail } from './store.js'
import type { Session } from './types.js'

/** 单个会话导出为 Markdown：标题、导出时间与当前分支的问答，思考过程不导出。 */
const formatSessionMarkdown = (session: Session): string => {
  const lines = [
    `# ${session.title || 'Mira 对话'}`,
    '',
    `导出时间：${new Date().toLocaleString()}`,
  ]
  for (const message of getVisibleMessages(session)) {
    if (message.role === 'user') {
      lines.push('', '## 我', '')
      if (message.content) {
        lines.push(message.content)
      }
      for (const file of message.files) {
        lines.push(`（附件：${file.name}）`)
      }
    } else {
      const text = getReplyText(message)
      if (text) {
        lines.push('', '## Mira', '', text)
      }
    }
  }
  return lines.join('\n')
}

const downloadMarkdown = (session: Session, markdown: string) => {
  const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${(session.title || 'mira-chat').replace(/[\\/:*?"<>|]/g, '_')}.md`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

/** 导出单个会话为 Markdown 文件并下载 */
export const exportSession = async (id: string): Promise<void> => {
  const session = await getSessionDetail(id)
  if (!session) {
    showToast({ key: 'sessionExportFailed', type: 'error' })
    return
  }
  downloadMarkdown(session, formatSessionMarkdown(session))
  showToast({ key: 'sessionExported' })
}

/** 分享单个会话：支持系统分享时走分享面板，用户取消不提示；不支持或分享失败时回退下载。 */
export const shareSession = async (id: string): Promise<void> => {
  const session = await getSessionDetail(id)
  if (!session) {
    showToast({ key: 'sessionExportFailed', type: 'error' })
    return
  }
  const markdown = formatSessionMarkdown(session)
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: session.title || 'Mira 对话', text: markdown })
      return
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return
      }
    }
  }
  downloadMarkdown(session, markdown)
  showToast({ key: 'sessionExported' })
}
