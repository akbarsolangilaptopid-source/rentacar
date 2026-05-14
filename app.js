// 1. View Details Function
// Ye function har car ki specific details ko URL parameters mein convert karke details page par bhejta hai
function viewDetails(name, price, img, fuel, year) {
    // URL parameters create karna
    const url = `details.html?name=${encodeURIComponent(name)}&price=${encodeURIComponent(price)}&img=${encodeURIComponent(img)}&fuel=${encodeURIComponent(fuel)}&year=${encodeURIComponent(year)}`;
    
    // Naye page (details.html) par redirect karna
    window.location.href = url;
}

// 2. Dark Mode Function (Jo aapne HTML mein onclick="darkmode()" lagaya hai)
function darkmode() {
    const body = document.body;
    const darkBtn = document.getElementById('Dark');
    
    // Toggle class (Aapko CSS mein .dark-theme add karni hogi)
    body.classList.toggle('dark-theme');
    
    if (body.classList.contains('dark-theme')) {
        darkBtn.innerText = "Light Mode";
        body.style.backgroundColor = "#1a1a1a";
        body.style.color = "white";
        // Navbar links ka color change karna
        document.querySelectorAll('.links ul li a').forEach(a => a.style.color = "white");
    } else {
        darkBtn.innerText = "Dark Mode";
        body.style.backgroundColor = "white";
        body.style.color = "black";
        document.querySelectorAll('.links ul li a').forEach(a => a.style.color = "black");
    }
}