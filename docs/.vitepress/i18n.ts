// Every language of the docs: its flag, its labels and its sidebar.
// Technical terms (vault, relayer, swap, wallet, order, PIN, XP, leaderboard, bunker) stay in English in every language.

export type Lang = 'en' | 'fr' | 'ru' | 'zh' | 'es' | 'ms'

export const LANGS: { code: Lang; prefix: string; label: string; short: string; flag: string; html: string }[] = [
  { code: 'en', prefix: '/', label: 'English', short: 'EN', flag: 'us', html: 'en-US' },
  { code: 'fr', prefix: '/fr/', label: 'Français', short: 'FR', flag: 'fr', html: 'fr' },
  { code: 'ru', prefix: '/ru/', label: 'Русский', short: 'RU', flag: 'ru', html: 'ru' },
  { code: 'zh', prefix: '/zh/', label: '中文', short: '中文', flag: 'cn', html: 'zh-CN' },
  { code: 'es', prefix: '/es/', label: 'Español', short: 'ES', flag: 'es', html: 'es' },
  { code: 'ms', prefix: '/ms/', label: 'Bahasa Melayu', short: 'MS', flag: 'my', html: 'ms' },
]

type Strings = {
  nav: [string, string, string, string]
  groups: [string, string, string, string, string, string, string]
  start: string[]; play: string[]; key: string[]; bunker: string[]; openrelay: string[]; developers: string[]; about: string[]
  badge: { new: string; devnet: string; soon: string }
  outline: string; prev: string; next: string; updated: string; footer: string; description: string
  menu: string; top: string; search: string; noResults: string
  helpful: { q: string; yes: string; unsure: string; no: string; thanks: string; more: string }
  improve: { title: string; text: string; edit: string; issue: string; how: string }
  hero: { hand: string; title: string; sub: string; search: string; start: string; play: string; relay: string; cap: string }
}

export const T: Record<Lang, Strings> = {
  en: {
    nav: ['Guide', 'Open relay', 'Developers', 'Play'],
    groups: ['Start', 'Play', 'Your key', 'Bunker', 'Open relay', 'Developers', 'About'],
    start: ['What is Brainblox', 'Play in the browser', 'Play from the terminal', 'The three brains'],
    play: ['The world', 'Controls', 'Chat with the AI', 'Teach Q404', 'Missions and XP', 'Leaderboard', 'Rewards'],
    key: ['ML-DSA-44 key and 24 words', 'PIN', 'Same key everywhere'],
    bunker: ['Bunker page and app', 'Vault on mainnet', 'Assistant', 'Rewards wallet'],
    openrelay: ['How it works', 'Vaults', 'Orders', 'Official relayer', 'Run your own relayer', 'Open relay yard and page', 'Limits and safety', 'Bounty', 'SDK', 'Leave Vault v1'],
    developers: ['Lean checks', 'CHECK terminal', 'Brainblox in Minecraft', 'Q404 on npm and Hugging Face', 'On-chain proofs', 'Upload a model', 'All repos'],
    about: ['Roadmap', 'Changelog', 'Security', 'Contribute'],
    badge: { new: 'New', devnet: 'Devnet', soon: 'Coming' },
    outline: 'On this page', prev: 'Previous', next: 'Next', updated: 'Last updated',
    footer: 'On Solana mainnet, devnet and Edgenet. Devnet and Edgenet are test networks that can be reset.',
    description: 'Brainblox documentation: play, your ML-DSA key, the bunker, the open relay vault and developer tools.',
    menu: 'Menu', top: 'Return to top', search: 'Search', noResults: 'No results for',
    helpful: { q: 'Was this helpful?', yes: 'Yes', unsure: 'Not sure', no: 'No', thanks: 'Thanks!', more: 'Thanks, tell us more on GitHub.' },
    improve: { title: 'Help improve this page', text: 'Spotted a mistake, an old fact or a bad translation? Fix it yourself or tell us.', edit: 'Edit this page', issue: 'Report an issue', how: 'How to contribute' },
    hero: { hand: 'one block = one byte', title: 'Docs', sub: 'Everything about Brainblox: the game where every block is one byte of a real AI on Solana, your post-quantum ML-DSA key, the bunker, the open relay vault and the tools for developers.', search: 'Search the docs…', start: 'Get started', play: 'Play now', relay: 'Open relay', cap: 'a model, rebuilt piece by piece' },
  },
  fr: {
    nav: ['Guide', 'Open relay', 'Développeurs', 'Jouer'],
    groups: ['Démarrer', 'Jouer', 'Votre clé', 'Bunker', 'Open relay', 'Développeurs', 'À propos'],
    start: ["Qu'est-ce que Brainblox", 'Jouer dans le navigateur', 'Jouer depuis le terminal', 'Les trois cerveaux'],
    play: ['Le monde', 'Commandes', "Discuter avec l'IA", 'Teach Q404', 'Missions et XP', 'Leaderboard', 'Récompenses'],
    key: ['Clé ML-DSA-44 et 24 mots', 'PIN', 'La même clé partout'],
    bunker: ['Page et app du bunker', 'Vault sur mainnet', 'Assistant', 'Wallet de récompenses'],
    openrelay: ['Fonctionnement', 'Vaults', 'Orders', 'Relayer officiel', 'Lancer votre relayer', 'Yard et page open relay', 'Limites et sécurité', 'Bounty', 'SDK', 'Quitter Vault v1'],
    developers: ['Lean checks', 'Terminal CHECK', 'Brainblox dans Minecraft', 'Q404 sur npm et Hugging Face', 'Preuves on-chain', 'Uploader un modèle', 'Tous les repos'],
    about: ['Roadmap', 'Changelog', 'Sécurité', 'Contribuer'],
    badge: { new: 'Nouveau', devnet: 'Devnet', soon: 'Bientôt' },
    outline: 'Sur cette page', prev: 'Précédent', next: 'Suivant', updated: 'Mis à jour',
    footer: 'Sur Solana mainnet, devnet et Edgenet. Devnet et Edgenet sont des réseaux de test qui peuvent être réinitialisés.',
    description: 'Documentation Brainblox : jouer, votre clé ML-DSA, le bunker, le vault open relay et les outils pour développeurs.',
    menu: 'Menu', top: 'Retour en haut', search: 'Rechercher', noResults: 'Aucun résultat pour',
    helpful: { q: 'Cette page vous a aidé ?', yes: 'Oui', unsure: 'Pas sûr', no: 'Non', thanks: 'Merci !', more: 'Merci, dites-nous en plus sur GitHub.' },
    improve: { title: 'Aidez à améliorer cette page', text: 'Une erreur, une info périmée ou une mauvaise traduction ? Corrigez-la vous-même ou signalez-la.', edit: 'Modifier cette page', issue: 'Signaler un problème', how: 'Comment contribuer' },
    hero: { hand: 'un bloc = un octet', title: 'Docs', sub: "Tout sur Brainblox : le jeu où chaque bloc est un octet d'une vraie IA sur Solana, votre clé post-quantique ML-DSA, le bunker, le vault open relay et les outils pour développeurs.", search: 'Rechercher dans la doc…', start: 'Commencer', play: 'Jouer', relay: 'Open relay', cap: 'un modèle, reconstruit pièce par pièce' },
  },
  ru: {
    nav: ['Руководство', 'Open relay', 'Разработчикам', 'Играть'],
    groups: ['Начало', 'Игра', 'Ваш ключ', 'Bunker', 'Open relay', 'Разработчикам', 'О проекте'],
    start: ['Что такое Brainblox', 'Играть в браузере', 'Играть из терминала', 'Три мозга'],
    play: ['Мир', 'Управление', 'Чат с ИИ', 'Teach Q404', 'Миссии и XP', 'Leaderboard', 'Награды'],
    key: ['Ключ ML-DSA-44 и 24 слова', 'PIN', 'Один ключ везде'],
    bunker: ['Страница и приложение Bunker', 'Vault на mainnet', 'Assistant', 'Wallet для наград'],
    openrelay: ['Как это работает', 'Vaults', 'Orders', 'Официальный relayer', 'Свой relayer', 'Yard и страница open relay', 'Лимиты и безопасность', 'Bounty', 'SDK', 'Выход из Vault v1'],
    developers: ['Lean checks', 'Терминал CHECK', 'Brainblox в Minecraft', 'Q404 на npm и Hugging Face', 'On-chain доказательства', 'Загрузить модель', 'Все репозитории'],
    about: ['Roadmap', 'Changelog', 'Безопасность', 'Участие'],
    badge: { new: 'Новое', devnet: 'Devnet', soon: 'Скоро' },
    outline: 'На этой странице', prev: 'Назад', next: 'Далее', updated: 'Обновлено',
    footer: 'В Solana mainnet, devnet и Edgenet. Devnet и Edgenet — тестовые сети, их могут сбросить.',
    description: 'Документация Brainblox: игра, ваш ключ ML-DSA, bunker, vault open relay и инструменты для разработчиков.',
    menu: 'Меню', top: 'Наверх', search: 'Поиск', noResults: 'Ничего не найдено по запросу',
    helpful: { q: 'Страница была полезной?', yes: 'Да', unsure: 'Не уверен', no: 'Нет', thanks: 'Спасибо!', more: 'Спасибо, расскажите подробнее на GitHub.' },
    improve: { title: 'Помогите улучшить страницу', text: 'Нашли ошибку, устаревший факт или неточный перевод? Исправьте сами или сообщите нам.', edit: 'Редактировать страницу', issue: 'Сообщить о проблеме', how: 'Как участвовать' },
    hero: { hand: 'один блок = один байт', title: 'Docs', sub: 'Всё о Brainblox: игра, где каждый блок — один байт настоящего ИИ на Solana, ваш постквантовый ключ ML-DSA, bunker, vault open relay и инструменты для разработчиков.', search: 'Поиск по документации…', start: 'Начать', play: 'Играть', relay: 'Open relay', cap: 'модель, собранная по кусочкам' },
  },
  zh: {
    nav: ['指南', 'Open relay', '开发者', '开始游戏'],
    groups: ['开始', '游戏', '你的密钥', 'Bunker', 'Open relay', '开发者', '关于'],
    start: ['什么是 Brainblox', '在浏览器中玩', '在终端中玩', '三个大脑'],
    play: ['世界', '操作', '与 AI 聊天', 'Teach Q404', '任务与 XP', 'Leaderboard', '奖励'],
    key: ['ML-DSA-44 密钥与 24 个单词', 'PIN', '处处同一把密钥'],
    bunker: ['Bunker 页面与应用', 'Mainnet 上的 Vault', 'Assistant', '奖励 wallet'],
    openrelay: ['工作原理', 'Vaults', 'Orders', '官方 relayer', '运行自己的 relayer', 'Open relay yard 与页面', '限制与安全', 'Bounty', 'SDK', '退出 Vault v1'],
    developers: ['Lean checks', 'CHECK 终端', 'Minecraft 中的 Brainblox', 'npm 与 Hugging Face 上的 Q404', '链上证明', '上传模型', '所有仓库'],
    about: ['Roadmap', 'Changelog', '安全', '参与贡献'],
    badge: { new: '新', devnet: 'Devnet', soon: '即将推出' },
    outline: '本页内容', prev: '上一页', next: '下一页', updated: '最后更新',
    footer: '运行于 Solana mainnet、devnet 和 Edgenet。Devnet 和 Edgenet 是测试网络，可能会被重置。',
    description: 'Brainblox 文档：游戏、你的 ML-DSA 密钥、bunker、open relay vault 和开发者工具。',
    menu: '菜单', top: '回到顶部', search: '搜索', noResults: '没有找到结果：',
    helpful: { q: '这页有帮助吗？', yes: '有', unsure: '不确定', no: '没有', thanks: '谢谢！', more: '谢谢，请在 GitHub 上告诉我们更多。' },
    improve: { title: '帮助改进本页', text: '发现错误、过时的信息或翻译问题？可以直接修改，也可以告诉我们。', edit: '编辑本页', issue: '报告问题', how: '如何参与贡献' },
    hero: { hand: '一个方块 = 一个字节', title: 'Docs', sub: '关于 Brainblox 的一切：每个方块都是 Solana 上一个真实 AI 的一个字节的游戏、你的后量子 ML-DSA 密钥、bunker、open relay vault 以及开发者工具。', search: '搜索文档…', start: '开始使用', play: '开始游戏', relay: 'Open relay', cap: '一个模型，一块一块重建' },
  },
  es: {
    nav: ['Guía', 'Open relay', 'Desarrolladores', 'Jugar'],
    groups: ['Empezar', 'Jugar', 'Tu clave', 'Bunker', 'Open relay', 'Desarrolladores', 'Acerca de'],
    start: ['Qué es Brainblox', 'Jugar en el navegador', 'Jugar desde la terminal', 'Los tres cerebros'],
    play: ['El mundo', 'Controles', 'Chatear con la IA', 'Teach Q404', 'Misiones y XP', 'Leaderboard', 'Recompensas'],
    key: ['Clave ML-DSA-44 y 24 palabras', 'PIN', 'La misma clave en todas partes'],
    bunker: ['Página y app del bunker', 'Vault en mainnet', 'Assistant', 'Wallet de recompensas'],
    openrelay: ['Cómo funciona', 'Vaults', 'Orders', 'Relayer oficial', 'Tu propio relayer', 'Yard y página de open relay', 'Límites y seguridad', 'Bounty', 'SDK', 'Salir de Vault v1'],
    developers: ['Lean checks', 'Terminal CHECK', 'Brainblox en Minecraft', 'Q404 en npm y Hugging Face', 'Pruebas on-chain', 'Subir un modelo', 'Todos los repos'],
    about: ['Roadmap', 'Changelog', 'Seguridad', 'Contribuir'],
    badge: { new: 'Nuevo', devnet: 'Devnet', soon: 'Próximamente' },
    outline: 'En esta página', prev: 'Anterior', next: 'Siguiente', updated: 'Última actualización',
    footer: 'En Solana mainnet, devnet y Edgenet. Devnet y Edgenet son redes de prueba que pueden reiniciarse.',
    description: 'Documentación de Brainblox: jugar, tu clave ML-DSA, el bunker, el vault de open relay y herramientas para desarrolladores.',
    menu: 'Menú', top: 'Volver arriba', search: 'Buscar', noResults: 'Sin resultados para',
    helpful: { q: '¿Te ayudó esta página?', yes: 'Sí', unsure: 'No estoy seguro', no: 'No', thanks: '¡Gracias!', more: 'Gracias, cuéntanos más en GitHub.' },
    improve: { title: 'Ayuda a mejorar esta página', text: '¿Viste un error, un dato viejo o una mala traducción? Corrígelo tú mismo o avísanos.', edit: 'Editar esta página', issue: 'Reportar un problema', how: 'Cómo contribuir' },
    hero: { hand: 'un bloque = un byte', title: 'Docs', sub: 'Todo sobre Brainblox: el juego donde cada bloque es un byte de una IA real en Solana, tu clave post-cuántica ML-DSA, el bunker, el vault de open relay y las herramientas para desarrolladores.', search: 'Buscar en la documentación…', start: 'Empezar', play: 'Jugar ahora', relay: 'Open relay', cap: 'un modelo, reconstruido pieza a pieza' },
  },
  ms: {
    nav: ['Panduan', 'Open relay', 'Pembangun', 'Main'],
    groups: ['Mula', 'Main', 'Kunci anda', 'Bunker', 'Open relay', 'Pembangun', 'Tentang'],
    start: ['Apa itu Brainblox', 'Main dalam pelayar', 'Main dari terminal', 'Tiga otak'],
    play: ['Dunia', 'Kawalan', 'Sembang dengan AI', 'Teach Q404', 'Misi dan XP', 'Leaderboard', 'Ganjaran'],
    key: ['Kunci ML-DSA-44 dan 24 perkataan', 'PIN', 'Kunci yang sama di mana-mana'],
    bunker: ['Halaman dan app bunker', 'Vault di mainnet', 'Assistant', 'Wallet ganjaran'],
    openrelay: ['Cara ia berfungsi', 'Vaults', 'Orders', 'Relayer rasmi', 'Jalankan relayer sendiri', 'Yard dan halaman open relay', 'Had dan keselamatan', 'Bounty', 'SDK', 'Keluar dari Vault v1'],
    developers: ['Lean checks', 'Terminal CHECK', 'Brainblox dalam Minecraft', 'Q404 di npm dan Hugging Face', 'Bukti on-chain', 'Muat naik model', 'Semua repo'],
    about: ['Roadmap', 'Changelog', 'Keselamatan', 'Sumbang'],
    badge: { new: 'Baharu', devnet: 'Devnet', soon: 'Akan datang' },
    outline: 'Dalam halaman ini', prev: 'Sebelum', next: 'Seterusnya', updated: 'Kemas kini terakhir',
    footer: 'Di Solana mainnet, devnet dan Edgenet. Devnet dan Edgenet ialah rangkaian ujian yang boleh ditetapkan semula.',
    description: 'Dokumentasi Brainblox: main, kunci ML-DSA anda, bunker, vault open relay dan alat untuk pembangun.',
    menu: 'Menu', top: 'Kembali ke atas', search: 'Cari', noResults: 'Tiada hasil untuk',
    helpful: { q: 'Adakah halaman ini membantu?', yes: 'Ya', unsure: 'Tidak pasti', no: 'Tidak', thanks: 'Terima kasih!', more: 'Terima kasih, beritahu kami lagi di GitHub.' },
    improve: { title: 'Bantu perbaiki halaman ini', text: 'Nampak kesilapan, fakta lama atau terjemahan yang salah? Betulkan sendiri atau beritahu kami.', edit: 'Sunting halaman ini', issue: 'Laporkan isu', how: 'Cara menyumbang' },
    hero: { hand: 'satu blok = satu bait', title: 'Docs', sub: 'Semua tentang Brainblox: permainan di mana setiap blok ialah satu bait AI sebenar di Solana, kunci pasca-kuantum ML-DSA anda, bunker, vault open relay dan alat untuk pembangun.', search: 'Cari dalam docs…', start: 'Mula', play: 'Main sekarang', relay: 'Open relay', cap: 'sebuah model, dibina semula sekeping demi sekeping' },
  },
}
