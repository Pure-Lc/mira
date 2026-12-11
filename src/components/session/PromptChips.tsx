import { setDraftText } from '../../services/chat/drafts.js'
import { sendMessage, useChatStore } from '../../services/chat/store.js'
import { usePromptPresets } from '../../services/prompts.js'
import { stopReadAloud } from '../../services/speech/readAloud.js'
import { useTranslate } from '../../i18n/index.js'
import { ensureApiKey } from '../settings/settingsDialogState.js'
import styles from './PromptChips.module.css'

/** 快捷指令：点一下直接把预设提示词发出去（新对话）。 */
export const PromptChips = () => {
  const t = useTranslate()
  const presets = usePromptPresets()
  return (
    <div className={styles.chips}>
      <div className={styles.title}>{t('promptPresetsTitle')}</div>
      <div className={styles.grid}>
        {presets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className={styles.chip}
            onClick={() => {
              if (useChatStore.getState().importingHistory || !ensureApiKey()) {
                return
              }
              setDraftText(null, preset.prompt)
              if (sendMessage(null)) {
                stopReadAloud()
              }
            }}
          >
            {preset.title}
          </button>
        ))}
      </div>
    </div>
  )
}
