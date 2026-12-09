function flipswitch() {
    const theme = document.getElementById('theme')
    if (theme.getAttribute('href') === '/css/style.css') {
        theme.setAttribute('href', '/css/style2.css');
    }
    else {
        theme.setAttribute('href', '/css/style.css')
    }
}