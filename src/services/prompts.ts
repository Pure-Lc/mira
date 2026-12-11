import { useSettings } from './settings.js'

/** 快捷指令预设：标题与发送文本各有中英两版，按当前界面语言取用。 */
export type PromptPreset = {
  id: string
  titleZh: string
  titleEn: string
  promptZh: string
  promptEn: string
}

export const PROMPT_PRESETS: PromptPreset[] = [
  {
    id: 'explain',
    titleZh: '解释概念',
    titleEn: 'Explain a concept',
    promptZh: '请用通俗易懂的方式解释「量子计算」，并举一个生活中的例子。',
    promptEn: 'Explain "quantum computing" in plain language, with an everyday example.',
  },
  {
    id: 'email',
    titleZh: '写一封邮件',
    titleEn: 'Write an email',
    promptZh: '帮我写一封简短得体的邮件，向团队同步项目进度，语气专业但不生硬。',
    promptEn:
      'Write a short, polite email updating the team on project progress, professional but not stiff.',
  },
  {
    id: 'translate',
    titleZh: '翻译润色',
    titleEn: 'Translate & polish',
    promptZh: '请把下面这段话翻译成地道的英文，并说明关键表达的选择原因：',
    promptEn: 'Translate the following into natural English and explain your key wording choices:',
  },
  {
    id: 'review-code',
    titleZh: '检查代码',
    titleEn: 'Review code',
    promptZh: '请帮我检查下面这段代码有没有 bug，并给出改进建议：',
    promptEn: 'Check the following code for bugs and suggest improvements:',
  },
  {
    id: 'summarize',
    titleZh: '总结文章',
    titleEn: 'Summarize an article',
    promptZh: '请帮我总结下面这篇文章的核心观点，列出 3 个要点：',
    promptEn: 'Summarize the core ideas of the article below in 3 key points:',
  },
  {
    id: 'plan',
    titleZh: '制定计划',
    titleEn: 'Make a plan',
    promptZh: '帮我制定一份 7 天的学习计划，每天 1 小时，目标是入门 Python。',
    promptEn: 'Make me a 7-day study plan, 1 hour a day, to get started with Python.',
  },
]

/** 按当前界面语言取用的预设列表 */
export const usePromptPresets = (): { id: string; title: string; prompt: string }[] => {
  const locale = useSettings((state) => state.locale)
  const zh = locale === 'zh-CN'
  return PROMPT_PRESETS.map((preset) => ({
    id: preset.id,
    title: zh ? preset.titleZh : preset.titleEn,
    prompt: zh ? preset.promptZh : preset.promptEn,
  }))
}
