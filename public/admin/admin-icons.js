/*
 * Sveltia's interface icons are Material Symbols. Replace the icons that are
 * visible in the admin with Kubai Icons (line style), keeping Sveltia's
 * original layout and text node in place.
 *
 * The official <kubai-icon> web component is loaded by admin/index.html.
 * If that CDN script cannot load, this file never starts and the Material
 * Symbols icons remain as a working fallback.
 */
;(() => {
  const ICONS = {
    accessibility_new: 'accessibility',
    account_circle: 'user',
    add: 'circle-plus',
    add_circle: 'circle-plus',
    add_photo_alternate: 'image-plus',
    arrow_back: 'arrow-left',
    arrow_downward: 'arrow-down',
    arrow_drop_down: 'chevron-down',
    arrow_drop_up: 'chevron-up',
    arrow_forward: 'arrow-right',
    arrow_upward: 'arrow-up',
    article: 'notebook-pen',
    article_shortcut: 'link-2',
    auto_awesome: 'sparkles',
    bug: 'bug',
    bug_report: 'bug',
    bookmark: 'bookmark',
    cancel: 'circle-x',
    check: 'circle-check',
    check_circle: 'circle-check',
    chevron_left: 'chevron-left',
    chevron_right: 'chevron-right',
    clear: 'circle-x',
    close: 'circle-x',
    cloud_download: 'download',
    cloud_off: 'cloud-off',
    cloud_upload: 'cloud-up',
    code: 'code',
    code_xml: 'file-code',
    collections: 'images',
    content_copy: 'copy',
    content_paste: 'clipboard-paste',
    create_new_folder: 'folder-plus',
    data_object: 'braces',
    database: 'database',
    delete: 'trash',
    delete_sweep: 'trash',
    delete_forever: 'trash',
    description: 'file-text',
    done: 'circle-check',
    download_for_offline: 'download',
    download: 'download',
    draft: 'image',
    drag_handle: 'grip',
    drag_indicator: 'grip',
    drive_folder_upload: 'folder-up',
    edit: 'pencil',
    edit_note: 'sticky-note',
    error: 'circle-alert',
    expand_less: 'chevron-up',
    expand_more: 'chevron-down',
    file_copy: 'copy',
    file_download: 'download',
    file_open: 'folder-open',
    file_present: 'file-text',
    file_upload: 'file-up',
    filter_list: 'filter',
    folder: 'folder',
    folder_delete: 'folder-x',
    folder_open: 'folder-open',
    format_bold: 'bold',
    format_italic: 'italic',
    format_list_bulleted: 'list',
    format_paragraph: 'pilcrow',
    fullscreen: 'maximize',
    fullscreen_exit: 'minimize',
    grid_view: 'grid',
    group: 'users',
    help: 'circle-help',
    help_outline: 'circle-help',
    history: 'history',
    image: 'image',
    info: 'info',
    insert_photo: 'image',
    keyboard: 'keyboard',
    keyboard_arrow_down: 'chevron-down',
    keyboard_arrow_left: 'chevron-left',
    keyboard_arrow_right: 'chevron-right',
    keyboard_arrow_up: 'chevron-up',
    label: 'tag',
    language: 'languages',
    launch: 'external-link',
    library_books: 'library',
    link: 'link',
    log_out: 'log-out',
    logout: 'log-out',
    lock: 'lock',
    lock_open: 'lock-open',
    markdown: 'file-code',
    menu: 'menu',
    menu_open: 'menu',
    monitor: 'monitor',
    more: 'more-horizontal',
    more_horiz: 'more-horizontal',
    more_vert: 'more-vertical',
    notifications: 'bell',
    open_in_browser: 'external-link',
    open_in_new: 'external-link',
    person: 'user',
    palette: 'palette',
    photo: 'image',
    photo_camera: 'camera',
    photo_library: 'images',
    refresh: 'sync',
    restore: 'rotate-ccw',
    remove_circle: 'circle-minus',
    redo: 'redo',
    save: 'save',
    save_alt: 'download',
    search: 'search',
    settings: 'settings',
    settings_applications: 'settings',
    smartphone: 'smartphone',
    star: 'star',
    strikethrough_s: 'strikethrough',
    swap_horiz: 'arrow-left-right',
    sync: 'sync',
    system_update_alt: 'download',
    table: 'table',
    terminal: 'terminal',
    get_app: 'download',
    tune: 'sliders',
    undo: 'undo',
    upload_file: 'file-up',
    visibility: 'eye',
    visibility_off: 'eye-off',
    warning: 'circle-alert',
  }

  const SVG_READY_SELECTOR = 'svg'
  const WAIT_LIMIT_MS = 30_000

  const resolveIcon = (name, host) => {
    // The top toolbar uses "article" for the content library view; the
    // collection row uses the same glyph for the writing collection.
    if (name === 'article' && host.closest('button')) return 'book-open'
    return ICONS[name]
  }

  const sourceText = (host, wrapper) => {
    if (wrapper) return wrapper.textContent.trim()
    return [...host.childNodes]
      .filter((node) => node.nodeType === Node.TEXT_NODE)
      .map((node) => node.textContent)
      .join('')
      .trim()
  }

  const iconSize = (host) => {
    const rect = host.getBoundingClientRect()
    const fallback = Number.parseFloat(getComputedStyle(host).fontSize) || 24
    return Math.max(
      12,
      Math.round(Math.min(rect.width || fallback, rect.height || fallback)),
    )
  }

  const markReadyWhenRendered = (host, glyph, name) => {
    if (glyph.dataset.watchName === name) return
    glyph.dataset.watchName = name
    const startedAt = performance.now()
    const wait = () => {
      if (
        !host.isConnected ||
        !glyph.isConnected ||
        glyph.getAttribute('name') !== name
      ) {
        return
      }
      if (glyph.querySelector(SVG_READY_SELECTOR)) {
        host.dataset.kubaiIcon = name
        return
      }
      if (performance.now() - startedAt > WAIT_LIMIT_MS) {
        // Give up on this icon without hiding the Material Symbols source, so
        // a stalled CDN request still leaves a usable icon behind.
        return
      }
      requestAnimationFrame(wait)
    }
    requestAnimationFrame(wait)
  }

  const restoreHost = (host) => {
    const wrapper = host.querySelector(':scope > .kubai-source-text')
    if (wrapper) {
      while (wrapper.firstChild) host.insertBefore(wrapper.firstChild, wrapper)
      wrapper.remove()
    }
    host.querySelector(':scope > kubai-icon')?.remove()
    host.classList.remove('kubai-host')
    host.removeAttribute('data-kubai-icon')
  }

  const ensureTrigger = (host) => {
    if (host.closest('button, a[href], [role="treeitem"]')) {
      const row = host.closest('.primary-sidebar .treeitem .row')
      if (row) row.setAttribute('data-kubai-trigger', '')
    }
  }

  const decorateHost = (host) => {
    const wrapper = host.querySelector(':scope > .kubai-source-text')
    const glyph = host.querySelector(':scope > kubai-icon')
    const source = sourceText(host, wrapper)
    if (!source) return

    const name = resolveIcon(source, host)
    if (!name) {
      if (wrapper || glyph) restoreHost(host)
      return
    }

    // Keep the Material Symbols text node alive in a hidden wrapper so Svelte
    // can keep updating dynamic icon names without losing the node.
    if (!wrapper) {
      const textNodes = [...host.childNodes].filter(
        (node) => node.nodeType === Node.TEXT_NODE,
      )
      if (!textNodes.length) return
      const nextWrapper = document.createElement('span')
      nextWrapper.className = 'kubai-source-text'
      nextWrapper.setAttribute('aria-hidden', 'true')
      host.insertBefore(nextWrapper, textNodes[0])
      for (const node of textNodes) nextWrapper.append(node)
    } else {
      for (const node of [...host.childNodes]) {
        if (node.nodeType === Node.TEXT_NODE) wrapper.append(node)
      }
    }

    ensureTrigger(host)

    let nextGlyph = glyph
    if (!nextGlyph) {
      nextGlyph = document.createElement('kubai-icon')
      nextGlyph.setAttribute('icon-style', 'line')
      nextGlyph.setAttribute('trigger', 'auto')
      nextGlyph.setAttribute('aria-hidden', 'true')
      nextGlyph.setAttribute('name', name)
      nextGlyph.setAttribute('size', String(iconSize(host)))
      host.classList.add('kubai-host')
      host.append(nextGlyph)
    } else {
      if (nextGlyph.getAttribute('name') !== name)
        nextGlyph.setAttribute('name', name)
      if (nextGlyph.getAttribute('size') !== String(iconSize(host))) {
        nextGlyph.setAttribute('size', String(iconSize(host)))
      }
    }
    if (
      host.dataset.kubaiIcon === name &&
      nextGlyph.querySelector(SVG_READY_SELECTOR)
    )
      return
    markReadyWhenRendered(host, nextGlyph, name)
  }

  const decorate = () => {
    for (const host of document.querySelectorAll(
      '.sui.icon.material-symbols-outlined',
    )) {
      decorateHost(host)
    }
  }

  const isIconRelated = (node) => {
    const element =
      node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement
    if (!element) return false
    return Boolean(
      element.closest('.sui.icon') ||
        element.matches('.sui.icon') ||
        element.querySelector('.sui.icon'),
    )
  }

  const markSingletonHeadings = () => {
    for (const heading of document.querySelectorAll(
      '.content-editor > .toolbar h2',
    )) {
      const firstLabel = heading.querySelector(
        ':scope > span > bdi:first-child',
      )
      heading.classList.toggle(
        'is-singleton-heading',
        firstLabel?.textContent.trim() === '文件',
      )
    }
  }

  const start = () => {
    const boot = () => {
      const observer = new MutationObserver((mutations) => {
        markSingletonHeadings()
        if (!mutations.some((mutation) => isIconRelated(mutation.target)))
          return
        if (observer.timer) return
        observer.timer = requestAnimationFrame(() => {
          observer.timer = 0
          observer.disconnect()
          try {
            decorate()
          } finally {
            observe()
          }
        })
      })
      const observe = () =>
        observer.observe(document.body, {
          childList: true,
          subtree: true,
          characterData: true,
        })

      markSingletonHeadings()
      decorate()
      observe()
    }

    const ready = document.fonts?.ready ?? Promise.resolve()
    ready.then(() => requestAnimationFrame(boot))
  }

  if (customElements.get('kubai-icon')) start()
  else customElements.whenDefined('kubai-icon').then(start)
})()
