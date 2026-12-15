// App-wide UI flags shared between a page and the layout. previewing: Me is showing the stranger's
// preview, so the layout hides the bottom navigation and makes room for the preview's own bottom bar.
// editing: Me is showing Edit profile, which has its own bottom bar (Save, Cancel) the same height.
// shop: Gears is on its Shop tab, so on phones the top bar shows My orders and the cart in place of
// Settings and Notifications.
export const ui = $state({ previewing: false, editing: false, shop: false });
