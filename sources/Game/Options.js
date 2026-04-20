import { Game } from './Game.js'
import { I18n } from './I18n.js'

export class Options
{
    constructor()
    {
        this.game = Game.getInstance()
        this.element = this.game.menu.items.get('options').contentElement

        this.setSound()
        this.setQuality()
        this.setLanguage()
        this.setRespawn()
        this.setReset()
        this.setRenderer()
        this.setServer()
        this.setLanguageChangeListener()
    }

    setSound()
    {
        const element = this.element.querySelector('.js-audio-toggle')

        element.addEventListener('click', this.game.audio.mute.toggle)
    }

    setLanguage()
    {
        const element = this.element.querySelector('.js-language')
        const flagElement = element.querySelector('.js-language-flag')
        const textElement = element.querySelector('.js-language-text')

        const updateLanguageUI = (langCode) =>
        {
            const langInfo = I18n.LANGUAGES[langCode]
            if(langInfo)
            {
                flagElement.src = `ui/flags/${langInfo.flag}.webp`
                textElement.textContent = langInfo.name
            }
        }

        updateLanguageUI(this.game.i18n.getCurrentLanguage())

        const availableLanguages = this.game.i18n.getAvailableLanguages()
        let currentIndex = availableLanguages.indexOf(this.game.i18n.getCurrentLanguage())

        element.addEventListener('click', () =>
        {
            currentIndex = (currentIndex + 1) % availableLanguages.length
            const newLang = availableLanguages[currentIndex]
            this.game.i18n.setLanguage(newLang)
        })

        this.game.i18n.events.on('languageChanged', (langCode) =>
        {
            updateLanguageUI(langCode)
            currentIndex = availableLanguages.indexOf(langCode)
        })
    }

    setQuality()
    {
        const element = this.element.querySelector('.js-quality-toggle')
        const text = element.querySelector('span')

        this.updateQualityText = () =>
        {
            text.textContent = this.game.quality.level === 0 
                ? this.game.i18n.t('options.qualityHigh') 
                : this.game.i18n.t('options.qualityLow')
        }

        this.updateQualityText()

        element.addEventListener('click', () =>
        {
            this.game.quality.changeLevel(this.game.quality.level === 0 ? 1 : 0)
        })

        this.game.quality.events.on('change', () =>
        {
            this.updateQualityText()
        })
    }

    setRespawn()
    {
        const element = this.element.querySelector('.js-respawn')

        element.addEventListener('click', () =>
        {
            this.game.player.respawn()
            this.game.menu.close()
        })
    }

    setReset()
    {
        const element = this.element.querySelector('.js-reset')

        element.addEventListener('click', () =>
        {
            this.game.reset()
            this.game.menu.close()
        })
    }

    setRenderer()
    {        
        if(this.game.rendering.renderer.backend.isWebGLBackend)
        {
            const element = this.element.querySelector('.js-renderer')
            element.classList.remove('is-success')
            element.classList.add('is-danger')

            const text = element.querySelector('span')
            const tooltip = element.querySelector('.js-tooltip')

            this.updateRendererText = () =>
            {
                text.textContent = this.game.i18n.t('options.rendererWebGL')
                tooltip.innerHTML = this.game.i18n.t('options.rendererTooltipError')
            }

            this.updateRendererText()
        }
    }

    setServer()
    {
        const element = this.element.querySelector('.js-server')
        const text = element.querySelector('span')
        const tooltip = element.querySelector('.js-tooltip')
        
        this.serverConnected = this.game.server.connected

        this.updateServerText = (connected) =>
        {
            if(connected)
            {
                element.classList.add('is-success')
                element.classList.remove('is-danger')
                
                text.textContent = this.game.i18n.t('options.serverOnline')
                tooltip.innerHTML = this.game.i18n.t('options.serverTooltipOnline')
            }
            else
            {
                element.classList.remove('is-success')
                element.classList.add('is-danger')
                text.textContent = this.game.i18n.t('options.serverOffline')
                tooltip.innerHTML = this.game.i18n.t('options.serverTooltipOffline')
            }
        }

        this.updateServerText(this.game.server.connected)

        this.game.server.events.on('connected', () =>
        {
            this.serverConnected = true
            this.updateServerText(true)
        })
        this.game.server.events.on('disconnected', () =>
        {
            this.serverConnected = false
            this.updateServerText(false)
        })
    }

    setLanguageChangeListener()
    {
        this.game.i18n.events.on('languageChanged', () =>
        {
            if(this.updateQualityText)
            {
                this.updateQualityText()
            }
            if(this.updateRendererText)
            {
                this.updateRendererText()
            }
            if(this.updateServerText)
            {
                this.updateServerText(this.serverConnected)
            }
        })
    }
}