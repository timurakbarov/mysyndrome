// Initialize Lucide icons
lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('close-btn');
    const drawer = document.getElementById('drawer');
    const drawerOverlay = document.getElementById('drawer-overlay');
    const launchAclsBtn = document.getElementById('launch-acls-btn');

    // Drawer Logic
    const toggleDrawer = () => {
        const isActive = drawer.classList.contains('active');
        if (isActive) {
            drawer.classList.remove('active');
            drawerOverlay.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
        } else {
            drawer.classList.add('active');
            drawerOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    };

    menuBtn.addEventListener('click', toggleDrawer);
    closeBtn.addEventListener('click', toggleDrawer);
    drawerOverlay.addEventListener('click', toggleDrawer);

    // Swipe to close functionality for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    drawer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    drawer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    const handleSwipe = () => {
        // Swipe left to close drawer
        if (touchEndX < touchStartX - 50) {
            if (drawer.classList.contains('active')) {
                toggleDrawer();
            }
        }
    };

    // Prevent scrolling default on touchmove inside drawer if not on scrollable content
    // but allow vertical scrolling of drawer content itself
    drawer.addEventListener('touchmove', (e) => {
        // This is a minimal implementation, allows scrolling in the drawer
    }, { passive: true});

    // Launch ACLS Logic
    launchAclsBtn.addEventListener('click', () => {
        const codeVectorUrl = "https://code-vector-eight.vercel.app/";
        window.open(codeVectorUrl, '_blank');
    });
});
