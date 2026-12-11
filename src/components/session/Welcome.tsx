import { useIsMobile } from '../../app/viewport.js'
import { useTranslate } from '../../i18n/index.js'
import { useSettings } from '../../services/settings.js'
import { MiraLogo } from '../base/MiraLogo.js'
import { ChatInput } from '../chatInput/ChatInput.js'
import { MobileHeader } from './MobileHeader.js'
import { PromptChips } from './PromptChips.js'
import styles from './Welcome.module.css'

/** 新对话：品牌标志 + 问候语 + 输入框 + 快捷指令。桌面端居中；移动端输入框吸底 */
export const Welcome = () => {
  const t = useTranslate()
  const isMobile = useIsMobile()
  const chatModel = useSettings((state) => state.chatModel)
  return (
    <div className={styles.container}>
      {isMobile ? <MobileHeader /> : null}
      <div className={styles.welcome}>
        <div className={styles.logo}>
          <MiraLogo size={isMobile ? 56 : 64} />
        </div>
        <div className={styles.greeting}>{t('welcomeMessageChat250808')}</div>
        <div className={styles.subtitle}>{t('welcomeSubtitle')}</div>
        <ChatInput sessionId={null} />
        <PromptChips />
        <div className={styles.modelHint}>{t('welcomeModelHint', { model: chatModel })}</div>
        {isMobile ? <div className={styles.caveat}>{t('contentCaveat')}</div> : null}
      </div>
    </div>
  )
}
