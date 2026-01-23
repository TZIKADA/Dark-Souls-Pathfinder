document.addEventListener('DOMContentLoaded', function() {
        console.log('Page loaded!');
        
        document.querySelectorAll('.button').forEach(button => {
                button.addEventListener('click', function(event) {
                        window.open(event.currentTarget.dataset.url, "_self");
                });
        });
});
