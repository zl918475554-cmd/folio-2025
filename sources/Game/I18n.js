import { Game } from './Game.js'
import { Events } from './Events.js'
import en from '../data/locales/en.js'
import zh from '../data/locales/zh.js'
import fr from '../data/locales/fr.js'
import ja from '../data/locales/ja.js'

export class I18n
{
    static SUPPORTED_LANGUAGES = ['en', 'zh', 'fr', 'ja']
    static DEFAULT_LANGUAGE = 'en'

    constructor()
    {
        this.game = Game.getInstance()
        this.events = new Events()

        this.locales = {
            en,
            zh,
            fr,
            ja
        }

        this.currentLanguage = this.detectLanguage()
        this.currentLocale = this.locales[this.currentLanguage]
    }

    detectLanguage()
    {
        const savedLanguage = localStorage.getItem('language')
        if(savedLanguage && I18n.SUPPORTED_LANGUAGES.includes(savedLanguage))
        {
            return savedLanguage
        }

        const browserLanguage = navigator.language || navigator.userLanguage
        if(browserLanguage)
        {
            const langCode = browserLanguage.split('-')[0].toLowerCase()
            if(I18n.SUPPORTED_LANGUAGES.includes(langCode))
            {
                return langCode
            }
        }

        return I18n.DEFAULT_LANGUAGE
    }

    setLanguage(languageCode)
    {
        if(!I18n.SUPPORTED_LANGUAGES.includes(languageCode))
        {
            console.warn(`Language '${languageCode}' is not supported. Using default.`)
            languageCode = I18n.DEFAULT_LANGUAGE
        }

        if(this.currentLanguage === languageCode)
        {
            return
        }

        this.currentLanguage = languageCode
        this.currentLocale = this.locales[languageCode]
        localStorage.setItem('language', languageCode)

        document.documentElement.lang = languageCode

        this.events.trigger('languageChange', [languageCode])
    }

    t(key, params = {})
    {
        const keys = key.split('.')
        let value = this.currentLocale

        for(const k of keys)
        {
            if(value && typeof value === 'object' && k in value)
            {
                value = value[k]
            }
            else
            {
                const enValue = this.getNestedValue(this.locales.en, keys)
                if(enValue !== undefined)
                {
                    console.warn(`Translation key '${key}' not found in '${this.currentLanguage}', using English fallback.`)
                    return this.replaceParams(enValue, params)
                }
                console.warn(`Translation key '${key}' not found.`)
                return key
            }
        }

        if(typeof value === 'string')
        {
            return this.replaceParams(value, params)
        }

        return value
    }

    getNestedValue(obj, keys)
    {
        let value = obj
        for(const k of keys)
        {
            if(value && typeof value === 'object' && k in value)
            {
                value = value[k]
            }
            else
            {
                return undefined
            }
        }
        return value
    }

    replaceParams(text, params)
    {
        return text.replace(/\{(\w+)\}/g, (match, key) =>
        {
            return params[key] !== undefined ? params[key] : match
        })
    }

    getSupportedLanguages()
    {
        return I18n.SUPPORTED_LANGUAGES
    }

    getLanguageName(languageCode)
    {
        return this.t(`languages.${languageCode}`)
    }

    updateHTMLElements()
    {
        const elements = document.querySelectorAll('[data-i18n]')
        elements.forEach(element =>
        {
            const key = element.getAttribute('data-i18n')
            if(key)
            {
                const translation = this.t(key)
                if(element.hasAttribute('data-i18n-html'))
                {
                    element.innerHTML = translation
                }
                else
                {
                    element.textContent = translation
                }
            }
        })

        const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]')
        placeholderElements.forEach(element =>
        {
            const key = element.getAttribute('data-i18n-placeholder')
            if(key)
            {
                element.placeholder = this.t(key)
            }
        })

        const titleElements = document.querySelectorAll('[data-i18n-title]')
        titleElements.forEach(element =>
        {
            const key = element.getAttribute('data-i18n-title')
            if(key)
            {
                element.title = this.t(key)
            }
        })
    }
}
