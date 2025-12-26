//@line 2 "$SRCDIR/mobile/android/app/geckoview-prefs.js"
pref('accessibility.browsewithcaret_shortcut.enabled', false);
pref('accessibility.typeaheadfind', false);
pref('accessibility.typeaheadfind.flashBar', 1);
pref('accessibility.typeaheadfind.linksonly', false);
pref('accessibility.typeaheadfind.timeout', 5000);
pref(
  'app.support.baseURL',
  'https://support.mozilla.org/1/mobile/%VERSION%/%OS%/%LOCALE%/'
);
//@line 24 "$SRCDIR/mobile/android/app/geckoview-prefs.js"
pref('app.update.channel', 'release');
//@line 26 "$SRCDIR/mobile/android/app/geckoview-prefs.js"
pref('app.update.timerFirstInterval', 30000); // milliseconds
pref('app.update.timerMinimumDelay', 30); // seconds
pref('apz.axis_lock.breakout_angle', '0.5235988');
pref('apz.content_response_timeout', 600);
pref('apz.drag.enabled', false);
pref('apz.fling_curve_function_x1', '0.59');
pref('apz.fling_curve_function_x2', '0.05');
pref('apz.fling_curve_function_y1', '0.46');
pref('apz.fling_curve_function_y2', '1.00');
pref('apz.fling_curve_threshold_inches_per_ms', '0.01');
pref('apz.fling_friction', '0.004');
pref('apz.fling_stopped_threshold', '0.0');
pref('apz.max_velocity_inches_per_ms', '0.07');
pref('apz.second_tap_tolerance', '0.3');
pref('apz.touch_move_tolerance', '0.03');
pref('apz.touch_start_tolerance', '0.06');
pref('breakpad.reportURL', 'https://crash-stats.mozilla.org/report/index/');
pref('browser.chrome.toolbar_tips', false);
pref('browser.dom.window.dump.enabled', true);
pref('browser.download.folderList', 1);
pref('browser.download.manager.addToRecentDocs', true);
pref('browser.download.open_pdf_attachments_inline', true);
pref('browser.download.useDownloadDir', true);
pref('browser.fixup.domainwhitelist.localhost', true);
pref('browser.link.open_newwindow', 3);
pref('browser.link.open_newwindow.restriction', 0);
pref('browser.meta_refresh_when_inactive.disabled', true);
pref('browser.safebrowsing.downloads.enabled', false);
pref('browser.safebrowsing.features.cryptomining.update', true);
pref('browser.safebrowsing.features.fingerprinting.update', true);
pref('browser.safebrowsing.features.malware.update', true);
pref('browser.safebrowsing.features.phishing.update', true);
pref('browser.safebrowsing.features.trackingAnnotation.update', true);
pref('browser.safebrowsing.features.trackingProtection.update', true);
pref('browser.search.suggest.enabled', false);
pref('browser.search.update', false);
pref('browser.sessionhistory.contentViewerTimeout', 360);
pref('browser.sessionhistory.max_entries', 50);
pref('browser.sessionstore.interval', 10000); // milliseconds
pref('browser.sessionstore.max_resumed_crashes', 2);
pref('browser.sessionstore.max_tabs_undo', 10);
pref('browser.sessionstore.privacy_level', 0);
pref('browser.sessionstore.resume_from_crash', true);
pref('browser.translations.enable', true);
pref('browser.translations.geckoview.enableAllTestMocks', false);
pref('browser.webcompat.geckoview.enableAllTestMocks', false);
pref('browser.xul.error_pages.expert_bad_cert', false);
pref('chrome.override_package.global', 'browser');
pref('chrome.override_package.mozapps', 'browser');
pref('chrome.override_package.passwordmgr', 'browser');
pref('devtools.console.stdout.chrome', true);
pref(
  'devtools.debugger.unix-domain-socket',
  'org.torproject.torbrowser/firefox-debugger-socket'
);
pref('dom.capture.enabled', true);
pref('dom.disable_open_during_load', true);
pref('dom.disable_window_move_resize', true);
pref('dom.ipc.keepProcessesAlive.extension', 1);
pref('dom.ipc.keepProcessesAlive.web', 1);
pref('dom.ipc.processCount.webCOOP+COEP', 38);
pref('dom.ipc.processPrelaunch.enabled', false);
pref('dom.max_script_run_time', 20);
pref('dom.meta-viewport.enabled', true);
pref('dom.push.maxRecentMessageIDsPerSubscription', 0);
pref('dom.webshare.enabled', true);
pref('extensions.autoDisableScopes', 15);
pref('extensions.enabledScopes', 5);
pref('extensions.experiments.enabled', false);
pref('extensions.formautofill.addresses.capture.enabled', true);
pref(
  'extensions.getAddons.browseAddons',
  'https://addons.mozilla.org/%LOCALE%/android/collections/4757633/mob/?page=1&collection_sort=-popularity'
);
pref('extensions.getAddons.cache.enabled', true);
pref(
  'extensions.getAddons.get.url',
  'https://services.addons.mozilla.org/api/v4/addons/search/?guid=%IDS%&lang=%LOCALE%'
);
pref(
  'extensions.getAddons.langpacks.url',
  'https://services.addons.mozilla.org/api/v4/addons/language-tools/?app=android&type=language&appversion=%VERSION%'
);
pref(
  'extensions.getAddons.search.browseURL',
  'https://addons.mozilla.org/%LOCALE%/android/search?q=%TERMS%&platform=%OS%&appver=%VERSION%'
);
pref('extensions.installDistroAddons', false);
pref('extensions.langpacks.signatures.required', true);
pref('extensions.logging.enabled', false);
pref('extensions.manifestV2.actionsPopupURLRestricted', true);
pref('extensions.strictCompatibility', false);
pref('extensions.systemAddon.update.enabled', true);
pref(
  'extensions.systemAddon.update.url',
  'https://aus5.mozilla.org/update/3/SystemAddons/%VERSION%/%BUILD_ID%/%BUILD_TARGET%/%LOCALE%/%CHANNEL%/%OS_VERSION%/%DISTRIBUTION%/%DISTRIBUTION_VERSION%/update.xml'
);
pref(
  'extensions.update.background.url',
  'https://versioncheck-bg.addons.mozilla.org/update/VersionCheck.php?reqVersion=%REQ_VERSION%&id=%ITEM_ID%&version=%ITEM_VERSION%&maxAppVersion=%ITEM_MAXAPPVERSION%&status=%ITEM_STATUS%&appID=%APP_ID%&appVersion=%APP_VERSION%&appOS=%APP_OS%&appABI=%APP_ABI%&locale=%APP_LOCALE%&currentAppVersion=%CURRENT_APP_VERSION%&updateType=%UPDATE_TYPE%&compatMode=%COMPATIBILITY_MODE%'
);
pref('extensions.update.enabled', true);
pref('extensions.update.interval', 86400);
pref(
  'extensions.update.url',
  'https://versioncheck.addons.mozilla.org/update/VersionCheck.php?reqVersion=%REQ_VERSION%&id=%ITEM_ID%&version=%ITEM_VERSION%&maxAppVersion=%ITEM_MAXAPPVERSION%&status=%ITEM_STATUS%&appID=%APP_ID%&appVersion=%APP_VERSION%&appOS=%APP_OS%&appABI=%APP_ABI%&locale=%APP_LOCALE%&currentAppVersion=%CURRENT_APP_VERSION%&updateType=%UPDATE_TYPE%&compatMode=%COMPATIBILITY_MODE%'
);
pref('extensions.webextOptionalPermissionPrompts', true);
pref('extensions.webextensions.early_background_wakeup_on_request', true);
pref('formhelper.autozoom', true);
pref('geckoview.console.enabled', false);
//@line 268 "$SRCDIR/mobile/android/app/geckoview-prefs.js"
pref('image.cache.size', 1048576); // bytes
pref('intl.locale.requested', '');
pref('keyword.enabled', true);
pref('layout.accessiblecaret.always_tilt', true);
pref(
  'layout.accessiblecaret.caret_shown_when_long_tapping_on_empty_content',
  true
);
pref('layout.accessiblecaret.extend_selection_for_phone_number', true);
pref('layout.accessiblecaret.hapticfeedback', true);
pref('layout.accessiblecaret.height', '22.0');
pref('layout.accessiblecaret.margin-left', '-11.5');
pref('layout.accessiblecaret.width', '22.0');
pref('layout.accessiblecaret.script_change_update_mode', 1);
pref('layout.css.report_errors', false);
pref('layout.spellcheckDefault', 0);
pref('media.eme.require-app-approval', true);
pref('media.geckoview.autoplay.request', true);
pref('media.gmp-gmpopenh264.autoupdate', false);
pref('media.gmp-gmpopenh264.enabled', true);
pref('media.gmp-gmpopenh264.visible', true);
pref('media.gmp-provider.enabled', true);
pref('media.mediadrm-widevinecdm.visible', true);
pref('media.navigator.permission.device', true);
pref('media.throttle-cellular-regardless-of-download-rate', true);
pref('media.video-queue.default-size', 3);
pref('media.video-queue.send-to-compositor-size', 1);
pref('network.buffer.cache.size', 16384);
pref('network.http.http2.default-hpack-buffer', 4096);
pref('network.http.http2.push-allowance', 32768);
pref('network.http.keep-alive.timeout', 109);
pref('network.http.max-persistent-connections-per-proxy', 20);
pref('network.protocol-handler.warn-external.mailto', false);
pref('network.protocol-handler.warn-external.tel', false);
pref('network.protocol-handler.warn-external.sms', false);
pref('network.protocol-handler.warn-external.vnd.youtube', false);
pref('network.tickle-wifi.enabled', true);
pref(
  'network.ohttp.configURL',
  'https://prod.ohttp-gateway.prod.webservices.mozgcp.net/ohttp-configs'
);
pref('network.ohttp.relayURL', 'https://mozilla-ohttp.fastly-edge.com/');
//@line 387 "$SRCDIR/mobile/android/app/geckoview-prefs.js"
pref('page_load.progressbar_completion', 0);
//@line 389 "$SRCDIR/mobile/android/app/geckoview-prefs.js"
pref('pdfjs.handleOctetStream', true);
pref('privacy.trackingprotection.pbmode.enabled', false);
pref('signon.firefoxRelay.feature', 'not available');
pref('signon.showAutoCompleteFooter', true);
pref(
  'toolkit.defaultChromeURI',
  'chrome://geckoview/content/geckoview.xhtml',
  locked
);
pref('toolkit.telemetry.unified', false);
pref('urlclassifier.downloadAllowTable', '');
pref('urlclassifier.downloadBlockTable', '');
pref(
  'urlclassifier.malwareTable',
  'goog-harmful-proto,goog-unwanted-proto,moztest-harmful-simple,moztest-malware-simple,moztest-unwanted-simple'
);
pref('webextensions.storage.sync.kinto', true);
pref('xpinstall.signatures.required', true);
pref('xpinstall.whitelist.add', 'https://addons.mozilla.org');
pref('xpinstall.whitelist.fileRequest', false);
//@line 1 "$SRCDIR/mobile/android/app/000-tor-browser-android.js"
//@line 1 "$SRCDIR/browser/app/profile/001-base-profile.js"
pref('intl.locale.requested', '');
pref('browser.startup.homepage', 'about:blank');
pref('browser.search.widget.lastUsed', '', locked);
pref('browser.search.update', false);
pref('startup.homepage_welcome_url', '');
pref('startup.homepage_welcome_url.additional', '');
pref('browser.aboutwelcome.enabled', false);
//@line 25 "$SRCDIR/browser/app/profile/001-base-profile.js"
pref('browser.privatebrowsing.resetPBM.enabled', false, locked);
//@line 28 "$SRCDIR/browser/app/profile/001-base-profile.js"
pref('app.update.auto', true);
pref('app.update.promptWaitTime', 3600);
//@line 39 "$SRCDIR/browser/app/profile/001-base-profile.js"
pref('app.update.staging.enabled', false);
//@line 45 "$SRCDIR/browser/app/profile/001-base-profile.js"
pref('browser.startup.homepage_override.buildID', '20100101');
pref('browser.disableResetPrompt', true);
pref('browser.privatebrowsing.autostart', true);
pref('browser.cache.disk.enable', false);
pref('permissions.memory_only', true);
pref('security.nocertdb', true);
pref('media.aboutwebrtc.hist.enabled', false);
pref('browser.download.useDownloadDir', false);
pref('browser.download.always_ask_before_handling_new_types', true);
pref('browser.download.manager.addToRecentDocs', false);
pref('browser.download.start_downloads_in_tmp_dir', true);
pref('browser.helperApps.deleteTempFileOnExit', true);
pref('browser.download.enable_spam_prevention', true);
pref('network.cache.shutdown_purge_in_background_task', false);
pref('signon.rememberSignons', false);
pref('browser.formfill.enable', false);
pref('signon.formlessCapture.enabled', false); // Added with tor-browser#41496
pref('signon.autofillForms', false);
pref('extensions.formautofill.available', '');
pref('extensions.formautofill.addresses.enabled', false);
pref('extensions.formautofill.creditCards.enabled', false);
pref('browser.sessionstore.privacy_level', 2);
pref('browser.privatebrowsing.forceMediaMemoryCache', true);
pref('media.memory_cache_max_size', 65536);
pref('dom.quotaManager.temporaryStorage.fixedLimit', 52428800);
pref('browser.sessionstore.resume_from_crash', false);
pref('browser.pagethumbnails.capturing_disabled', true);
pref('browser.backup.enabled', false);
pref('browser.backup.scheduled.enabled', false);
pref('browser.privatebrowsing.preserveClipboard', false);
pref('clipboard.imageAsFile.enabled', false);
pref('clipboard.copyPrivateDataToClipboardCloudOrHistory', false);
pref('dom.security.https_only_mode', true);
pref('dom.security.https_only_mode_pbm', true);
pref('dom.security.https_first_add_exception_on_failure', false);
pref('network.http.referer.hideOnionSource', true);
pref('security.ssl.require_safe_negotiation', true);
pref('security.ssl3.dhe_rsa_aes_128_sha', false, locked);
pref('security.ssl3.dhe_rsa_aes_256_sha', false, locked);
pref('security.tls.version.enable-deprecated', false, locked);
pref('security.ssl.disable_session_identifiers', true);
pref('browser.send_pings', false);
pref('webchannel.allowObject.urlWhitelist', '');
pref('geo.enabled', false);
pref('geo.provider.network.url', '');
pref('geo.provider.ms-windows-location', false);
pref('geo.provider.use_corelocation', false);
pref('geo.provider.use_gpsd', false);
pref('geo.provider.use_geoclue', false);
pref('browser.search.suggest.enabled', false);
pref('browser.search.suggest.enabled.private', false);
pref('browser.urlbar.suggest.searches', false);
pref('browser.urlbar.suggest.quicksuggest.nonsponsored', false);
pref('browser.urlbar.suggest.quicksuggest.sponsored', false);
pref('browser.urlbar.suggest.addons', false);
pref('browser.urlbar.addons.featureGate', false);
pref('browser.urlbar.suggest.weather', false);
pref('browser.urlbar.weather.featureGate', false);
pref('browser.urlbar.suggest.trending', false);
pref('browser.urlbar.trending.featureGate', false);
pref('browser.urlbar.pocket.featureGate', false);
pref('browser.urlbar.groupLabels.enabled', false);
pref('browser.safebrowsing.malware.enabled', false);
pref('browser.safebrowsing.phishing.enabled', false);
pref('browser.safebrowsing.downloads.enabled', false);
pref('browser.safebrowsing.downloads.remote.enabled', false);
pref('browser.safebrowsing.blockedURIs.enabled', false);
pref('browser.safebrowsing.downloads.remote.url', '');
pref('browser.safebrowsing.provider.google.updateURL', '');
pref('browser.safebrowsing.provider.google.gethashURL', '');
pref('browser.safebrowsing.provider.google4.updateURL', '');
pref('browser.safebrowsing.provider.google4.gethashURL', '');
pref('browser.safebrowsing.provider.mozilla.updateURL', '');
pref('browser.safebrowsing.provider.mozilla.gethashURL', '');
pref('browser.urlbar.recentsearches.featureGate', false);
pref('browser.urlbar.suggest.recentsearches', false);
pref('browser.urlbar.update2.engineAliasRefresh', false);
pref('browser.uitour.enabled', false);
pref('toolkit.telemetry.unified', false);
pref('toolkit.telemetry.enabled', false, locked);
pref('toolkit.telemetry.server', 'data:,');
pref('toolkit.telemetry.archive.enabled', false);
pref('toolkit.telemetry.newProfilePing.enabled', false); // Added in tor-browser#41496
pref('toolkit.telemetry.shutdownPingSender.enabled', false); // Added in tor-browser#41496
pref('toolkit.telemetry.firstShutdownPing.enabled', false); // Added in tor-browser#41496
pref('toolkit.telemetry.updatePing.enabled', false); // Make sure updater telemetry is disabled; see #25909.
pref('toolkit.telemetry.bhrPing.enabled', false);
pref('toolkit.telemetry.coverage.opt-out', true);
pref('datareporting.healthreport.uploadEnabled', false);
pref('datareporting.policy.dataSubmissionEnabled', false);
pref(
  'toolkit.telemetry.cachedClientID',
  'c0ffeec0-ffee-c0ff-eec0-ffeec0ffeec0',
  locked
);
pref(
  'toolkit.telemetry.cachedProfileGroupID',
  'decafdec-afde-cafd-ecaf-decafdecafde',
  locked
);
pref(
  'datareporting.dau.cachedUsageProfileID',
  'beefbeef-beef-beef-beef-beeefbeefbee',
  locked
);
pref(
  'datareporting.dau.cachedUsageProfileGroupID',
  'b0bacafe-b0ba-cafe-b0ba-cafeb0bacafe',
  locked
);
pref('toolkit.coverage.opt-out', true);
pref('toolkit.coverage.endpoint.base', '');
pref('browser.tabs.crashReporting.sendReport', false);
pref('browser.crashReports.unsubmittedCheck.autoSubmit2', false);
pref('browser.crashReports.unsubmittedCheck.enabled', false);
pref('browser.preonboarding.enabled', false);
pref('security.xfocsp.errorReporting.enabled', false);
pref('breakpad.reportURL', 'data:');
pref('captchadetection.actor.enabled', false);
//@line 265 "$SRCDIR/browser/app/profile/001-base-profile.js"
pref('identity.fxaccounts.enabled', false);
pref('identity.sync.tokenserver.uri', '');
pref('services.sync.engine.addons', false);
pref('services.sync.engine.addresses', false);
pref('services.sync.engine.bookmarks', false);
pref('services.sync.engine.creditcards', false);
pref('services.sync.engine.history', false);
pref('services.sync.engine.passwords', false);
pref('services.sync.engine.prefs', false);
pref('services.sync.engine.tabs', false);
pref('extensions.getAddons.cache.enabled', false); // https://blog.mozilla.org/addons/how-to-opt-out-of-add-on-metadata-updates/
pref('privacy.donottrackheader.enabled', false); // (mullvad-browser#17)
pref('privacy.trackingprotection.enabled', false);
pref('privacy.trackingprotection.pbmode.enabled', false);
pref('privacy.trackingprotection.emailtracking.pbmode.enabled', false);
pref('privacy.trackingprotection.annotate_channels', false);
pref('privacy.trackingprotection.cryptomining.enabled', false);
pref('privacy.trackingprotection.fingerprinting.enabled', false);
pref('privacy.trackingprotection.socialtracking.enabled', false);
pref('privacy.bounceTrackingProtection.mode', 0);
pref('privacy.socialtracking.block_cookies.enabled', false);
pref('privacy.annotate_channels.strict_list.enabled', false);
pref('privacy.fingerprintingProtection.remoteOverrides.enabled', false);
pref('extensions.pocket.enabled', false);
pref('dom.private-attribution.submission.enabled', false);
pref('extensions.hideNoScript', true);
pref('extensions.hideUnifiedWhenEmpty', true);
pref('browser.newtabpage.activity-stream.discoverystream.enabled', false);
pref('browser.newtabpage.activity-stream.feeds.section.topstories', false);
pref('browser.newtabpage.activity-stream.showSponsored', false);
pref('browser.newtabpage.activity-stream.showSponsoredTopSites', false);
pref('browser.newtabpage.activity-stream.default.sites', '');
pref('browser.newtabpage.activity-stream.feeds.telemetry', false);
pref('browser.newtabpage.activity-stream.telemetry', false);
pref('browser.newtabpage.activity-stream.asrouter.providers.cfr', 'null');
pref(
  'browser.newtabpage.activity-stream.asrouter.providers.message-groups',
  'null'
);
pref(
  'browser.newtabpage.activity-stream.asrouter.providers.messaging-experiments',
  'null'
);
pref('browser.newtabpage.activity-stream.asrouter.useRemoteL10n', false);
pref('browser.search.serpEventTelemetryCategorization.enabled', false);
pref('browser.translations.enable', false, locked);
pref('browser.ml.enable', false, locked);
pref('browser.ml.chat.enabled', false, locked);
pref('browser.ml.linkPreview.enabled', false, locked);
pref('browser.tabs.groups.smart.enabled', false, locked);
pref('browser.tabs.groups.smart.userEnabled', false, locked);
pref('extensions.ml.enabled', false, locked);
pref('pdfjs.enableAltText', false, locked);
pref('pdfjs.enableAltTextForEnglish', false, locked);
pref('pdfjs.enableGuessAltText', false, locked);
pref('pdfjs.enableAltTextModelDownload', false, locked);
pref('browser.urlbar.quicksuggest.mlEnabled', false, locked);
pref('places.semanticHistory.featureGate', false, locked);
pref('cookiebanners.service.mode', 0);
pref('cookiebanners.service.mode.privateBrowsing', 0);
pref('cookiebanners.ui.desktop.enabled', false);
pref('browser.preferences.moreFromMozilla', false);
pref('extensions.webcompat-reporter.enabled', false);
pref('browser.contentanalysis.enabled', false);
pref('browser.contentanalysis.default_result', 0);
pref('toolkit.contentRelevancy.enabled', false);
pref('toolkit.contentRelevancy.ingestEnabled', false);
pref('toolkit.contentRelevancy.log', false);
pref('browser.search.region', 'US'); // Disable GeoIP search lookups (#16254)
pref('browser.region.network.scan', false);
pref('browser.region.network.url', '');
pref('browser.region.local-geocoding', false);
pref('browser.region.update.enabled', false);
pref('browser.tabs.remote.separatePrivilegedMozillaWebContentProcess', false);
pref('browser.tabs.remote.separatedMozillaDomains', '');
pref('browser.urlbar.dnsResolveSingleWordsAfterSearch', 0);
pref('messaging-system.rsexperimentloader.enabled', false);
pref('app.shield.optoutstudies.enabled', false);
pref('app.normandy.enabled', false);
pref('app.normandy.api_url', '');
pref('browser.newtabpage.activity-stream.asrouter.userprefs.cfr.addons', false); // disable CFR [FF67+]
pref(
  'browser.newtabpage.activity-stream.asrouter.userprefs.cfr.features',
  false
); // disable CFR [FF67+]
pref('network.trr.default_provider_uri', '');
pref('network.trr.exclude-etc-hosts', false);
pref('security.remote_settings.crlite_filters.enabled', false);
pref('security.pki.crlite_mode', 0);
pref('signon.management.page.breach-alerts.enabled', false);
pref('signon.firefoxRelay.feature', 'disabled');
pref('signon.recipes.remoteRecipes.enabled', false);
pref('dom.serviceWorkers.enabled', false);
pref('dom.push.enabled', false);
pref('dom.push.serverURL', '');
//@line 461 "$SRCDIR/browser/app/profile/001-base-profile.js"
pref('privacy.resistFingerprinting', true, locked);
pref('privacy.resistFingerprinting.exemptedDomains', '', locked);
pref('privacy.resistFingerprinting.randomDataOnCanvasExtract', true, locked);
//@line 472 "$SRCDIR/browser/app/profile/001-base-profile.js"
pref('privacy.resistFingerprinting.skipEarlyBlankFirstPaint', true);
pref('webgl.disable-fail-if-major-performance-caveat', true);
pref('webgl.enable-webgl2', false);
pref('browser.link.open_newwindow.restriction', 0); // Bug 9881: Open popups in new tabs (to avoid fullscreen popups)
pref('gfx.offscreencanvas.enabled', false);
pref('dom.disable_window_move_resize', true);
pref('media.benchmark.vp9.threshold', 0);
pref('media.hevc.enabled', false);
pref('privacy.resistFingerprinting.block_mozAddonManager', true); // Bug 26114
pref('dom.webmidi.enabled', false); // Bug 41398: Disable Web MIDI API
pref('media.devices.enumerate.legacy.enabled', false);
//@line 503 "$SRCDIR/browser/app/profile/001-base-profile.js"
pref('dom.vr.enabled', false); // Bug 21607: Disable WebVR for now
pref('security.webauth.webauthn', false); // Bug 26614: Disable Web Authentication API for now
pref('dom.postMessage.sharedArrayBuffer.withCOOP_COEP', false);
pref('security.remote_settings.intermediates.enabled', false);
pref('dom.use_components_shim', false);
pref('privacy.resistFingerprinting.letterboxing', true);
pref('privacy.resistFingerprinting.letterboxing.vcenter', true);
pref('privacy.resistFingerprinting.letterboxing.gradient', true);
pref('privacy.resistFingerprinting.letterboxing.rememberSize', false);
pref('privacy.resistFingerprinting.resizeWarnings', 3);
pref('browser.startup.blankWindow', false);
pref('dom.netinfo.enabled', false);
pref('network.http.referer.defaultPolicy', 2); // Bug 32948: Make referer behavior consistent regardless of private browing mode status
pref('network.http.referer.defaultPolicy.pbmode', 2);
pref('network.http.referer.XOriginTrimmingPolicy', 2); // Bug 17228: Force trim referer to scheme+host+port in cross-origin requests
pref('network.http.windows-sso.enabled', false, locked);
pref('network.http.microsoft-entra-sso.enabled', false);
pref('network.microsoft-sso-authority-list', '');
pref('pdfjs.enableScripting', false);
//@line 537 "$SRCDIR/browser/app/profile/001-base-profile.js"
pref('pdfjs.disabled', false, locked);
//@line 540 "$SRCDIR/browser/app/profile/001-base-profile.js"
pref('browser.display.document_color_use', 1);
pref('browser.display.use_system_colors', false);
pref('widget.non-native-theme.use-theme-accent', false);
pref('widget.wayland.vsync.enabled', false);
pref('javascript.options.spectre.disable_for_isolated_content', false);
pref('privacy.firstparty.isolate', true); // Always enforce first party isolation
pref('privacy.partition.network_state', false);
pref('network.cookie.cookieBehavior', 1);
pref('network.cookie.cookieBehavior.pbmode', 1);
pref('network.predictor.enabled', false); // Temporarily disabled. See https://bugs.torproject.org/16633
pref('network.predictor.enable-prefetch', false);
pref('network.http.speculative-parallel-limit', 0);
pref('browser.places.speculativeConnect.enabled', false);
pref('network.prefetch-next', false);
pref('browser.urlbar.speculativeConnect.enabled', false);
pref('privacy.purge_trackers.enabled', false);
pref('network.auth.subresource-http-auth-allow', 1);
pref('network.dns.disablePrefetch', true);
pref('network.dns.disablePrefetchFromHTTPS', true);
pref('dom.prefetch_dns_for_anchor_http_document', false);
pref('dom.prefetch_dns_for_anchor_https_document', false);
pref('network.protocol-handler.external-default', false);
pref('network.protocol-handler.external.mailto', false);
pref('network.protocol-handler.external.news', false);
pref('network.protocol-handler.external.nntp', false);
pref('network.protocol-handler.external.snews', false);
pref('network.protocol-handler.warn-external.mailto', true);
pref('network.protocol-handler.warn-external.news', true);
pref('network.protocol-handler.warn-external.nntp', true);
pref('network.protocol-handler.warn-external.snews', true);
//@line 597 "$SRCDIR/browser/app/profile/001-base-profile.js"
pref('network.proxy.allow_bypass', false, locked); // #40682
pref('network.proxy.failover_direct', false, locked);
pref('network.http.tailing.enabled', true, locked);
pref('network.socket.ip_addr_any.disabled', true);
pref('network.gio.supported-protocols', '');
pref('media.peerconnection.enabled', false); // Disable WebRTC interfaces
pref('media.peerconnection.ice.obfuscate_host_addresses', true);
pref('media.peerconnection.ice.relay_only', true);
pref('media.peerconnection.ice.default_address_only', true);
pref('media.peerconnection.ice.no_host', true);
pref('media.peerconnection.ice.proxy_only_if_behind_proxy', true);
pref('media.navigator.enabled', false);
pref('media.gmp-provider.enabled', false);
pref('media.gmp-manager.url.override', 'data:text/plain,');
pref('media.gmp-manager.updateEnabled', false);
pref('browser.eme.ui.enabled', false);
pref('media.gmp-widevinecdm.visible', false);
pref('media.gmp-widevinecdm.enabled', false);
pref('media.eme.enabled', false);
pref('media.mediadrm-widevinecdm.visible', false);
pref('devtools.debugger.chrome-debugging-host', '127.0.0.1');
pref('network.file.disable_unc_paths', true);
pref('network.file.path_blacklist', '/net');
pref('svg.disabled', false);
pref('mathml.disabled', false);
pref('svg.context-properties.content.allowed-domains', '');
pref('security.ssl.enable_false_start', true);
pref('network.manage-offline-status', false);
pref('network.captive-portal-service.enabled', false);
pref('network.connectivity-service.enabled', false);
pref('captivedetect.canonicalURL', '');
//@line 683 "$SRCDIR/browser/app/profile/001-base-profile.js"
pref('extensions.autoDisableScopes', 0);
pref('extensions.enabledScopes', 5); // AddonManager.SCOPE_PROFILE=1 | AddonManager.SCOPE_APPLICATION=4
pref('extensions.getAddons.showPane', false);
pref('extensions.htmlaboutaddons.recommendations.enabled', false);
pref('browser.discovery.enabled', false);
pref('extensions.webextensions.restrictedDomains', '');
pref('extensions.postDownloadThirdPartyPrompt', false);
pref('extensions.abuseReport.enabled', false);
pref('intl.multilingual.downloadEnabled', false);
pref('security.cert_pinning.enforcement_level', 2);
pref('security.osclientcerts.autoload', false);
pref('security.enterprise_roots.enabled', false);
pref('security.certerrors.mitm.priming.enabled', false);
pref('security.certerrors.mitm.auto_enable_enterprise_roots', false);
pref('browser.menu.share_url.allow', false, locked);
pref('browser.urlbar.suggest.topsites', false);
pref('browser.urlbar.quicksuggest.enabled', false);
pref('browser.urlbar.richSuggestions.featureGate', false);
pref('browser.urlbar.yelp.featureGate', false);
pref('browser.urlbar.mdn.featureGate', false);
pref('browser.tabs.searchclipboardfor.middleclick', false);
pref('intl.multilingual.liveReload', false);
pref('privacy.query_stripping.enabled', true);
pref('privacy.query_stripping.enabled.pbmode', true);
pref('privacy.query_stripping.strip_on_share.enabled', true);
pref('privacy.globalprivacycontrol.enabled', true);
pref('privacy.globalprivacycontrol.pbmode.enabled', true);
pref('dom.text-recognition.enabled', false);
pref('browser.new_identity.log_level', 'Info');
//@line 784 "$SRCDIR/browser/app/profile/001-base-profile.js"
//@line 786 "$SRCDIR/browser/app/profile/001-base-profile.js"
pref('font.name-list.emoji', 'Noto Color Emoji');
//@line 790 "$SRCDIR/browser/app/profile/001-base-profile.js"
//@line 1093 "$SRCDIR/browser/app/profile/001-base-profile.js"
pref('browser.laterrun.enabled', false, locked);
pref('browser.urlbar.trimURLs', false);
//@line 2 "$SRCDIR/browser/app/profile/000-tor-browser.js"
pref('app.update.notifyDuringDownload', true);
pref('app.update.badgeWaitTime', 0);
pref(
  'app.feedback.baseURL',
  'https://support.torproject.org/%LOCALE%/misc/bug-or-feedback/'
);
pref('browser.shell.checkDefaultBrowser', false);
pref('network.proxy.socks', '127.0.0.1');
pref('network.proxy.socks_port', 9150);
pref('network.proxy.socks_remote_dns', true);
pref('network.proxy.no_proxies_on', ''); // For fingerprinting and local service vulns (#10419)
pref('network.proxy.allow_hijacking_localhost', true); // Allow proxies for localhost (#31065)
pref('network.proxy.type', 1);
pref('network.security.ports.banned', '', locked);
pref('network.dns.disabled', true); // This should cover the #5741 patch for DNS leaks
pref('network.http.max-persistent-connections-per-proxy', 256);
pref('network.trr.mode', 5, locked);
pref('dom.securecontext.allowlist_onions', true);
pref('dom.security.https_only_mode.upgrade_onion', false);
pref('network.http.http3.enable', false);
pref('network.http.connection-retry-timeout', 0);
pref('extensions.torbutton.use_nontor_proxy', false);
pref('browser.startup.homepage', 'about:tor');
pref('browser.base-browser-support-url', 'https://support.torproject.org/tbb');
pref('browser.download.showTorWarning', true);
pref('torbrowser.settings.quickstart.enabled', false);
pref('torbrowser.settings.bridges.enabled', false);
pref('torbrowser.settings.bridges.source', -1);
pref('torbrowser.settings.bridges.lox_id', '');
pref('torbrowser.settings.bridges.builtin_type', '');
pref('torbrowser.settings.proxy.enabled', false);
pref('torbrowser.settings.proxy.type', -1);
pref('torbrowser.settings.proxy.address', '');
pref('torbrowser.settings.proxy.port', 0);
pref('torbrowser.settings.proxy.username', '');
pref('torbrowser.settings.proxy.password', '');
pref('torbrowser.settings.firewall.enabled', false);
pref('torbrowser.settings.firewall.allowed_ports', '');
pref('extensions.torbutton.pref_fixup_version', 0);
pref('extensions.torlauncher.start_tor', true);
pref('extensions.torlauncher.prompt_at_startup', true);
pref('extensions.torlauncher.max_tor_log_entries', 1000);
pref('extensions.torlauncher.control_host', '127.0.0.1');
pref('extensions.torlauncher.control_port', 9151);
pref('extensions.torlauncher.control_port_use_ipc', false);
pref('extensions.torlauncher.control_ipc_path', '');
pref('extensions.torlauncher.socks_port_use_ipc', false);
pref('extensions.torlauncher.socks_ipc_path', '');
pref(
  'extensions.torlauncher.socks_port_flags',
  'ExtendedErrors IPv6Traffic PreferIPv6 KeepAliveIsolateSOCKSAuth'
);
pref('extensions.torlauncher.tor_path', '');
pref('extensions.torlauncher.torrc_path', '');
pref('extensions.torlauncher.tordatadir_path', '');
pref('extensions.torlauncher.bridgedb_front', 'vuejs.org');
pref(
  'extensions.torlauncher.bridgedb_reflector',
  'https://bespoke-strudel-c243cc.netlify.app'
);
pref(
  'extensions.torlauncher.moat_service',
  'https://bridges.torproject.org/moat'
);
pref('browser.tor_provider.log_level', 'Warn');
pref('browser.tor_provider.cp_log_level', 'Warn');
pref('lox.log_level', 'Warn');
pref('torbrowser.bootstrap.log_level', 'Info');
pref('browser.torsettings.log_level', 'Warn');
pref('browser.torMoat.loglevel', 'Warn');
pref('browser.tordomainisolator.loglevel', 'Warn');
pref('browser.torcircuitpanel.loglevel', 'Log');
pref('browser.tor_android.log_level', 'Info');
pref('browser.dragdropfilter.log_level', 'Warn');
pref('browser.onionAuthPrompt.loglevel', 'Warn');
pref('browser.onionalias.log_level', 'Warn');
pref('browser.torRequestWatch.log_level', 'Warn');
//@line 7 "$SRCDIR/mobile/android/app/000-tor-browser-android.js"
pref('app.update.auto', false);
pref('browser.startup.homepage_override.mstone', 'ignore');
pref('privacy.clearOnShutdown.cache', true);
pref('privacy.clearOnShutdown.cookies', true);
pref('privacy.clearOnShutdown.downloads', true);
pref('privacy.clearOnShutdown.formdata', true);
pref('privacy.clearOnShutdown.history', true);
pref('privacy.clearOnShutdown.offlineApps', true);
pref('privacy.clearOnShutdown.passwords', true);
pref('privacy.clearOnShutdown.sessions', true);
pref('privacy.clearOnShutdown.siteSettings', true);
pref('media.realtime_decoder.enabled', false);
pref('media.hls.enabled', false);
pref('security.webauth.webauthn_enable_android_fido2', false);
