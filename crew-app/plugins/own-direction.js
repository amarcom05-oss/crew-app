/* cro sets right-to-left from its own language switch. Without this, a phone set to Arabic
 * would mirror left/right a second time on the very first launch. */
const { withMainApplication } = require('expo/config-plugins');
module.exports = (config) =>
  withMainApplication(config, (c) => {
    const line = '    com.facebook.react.modules.i18nmanager.I18nUtil.instance.allowRTL(this, false)';
    if (!c.modResults.contents.includes('i18nmanager.I18nUtil')) {
      const before = c.modResults.contents;
      c.modResults.contents = before.replace(/(super\.onCreate\(\)\s*\n)/, `$1${line}\n`);
      if (c.modResults.contents === before) throw new Error('own-direction: onCreate not found in MainApplication');
    }
    return c;
  });
