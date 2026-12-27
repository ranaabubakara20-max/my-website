<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CasaCraft | Interior Design Studio</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Georgia, serif;
    background: #f8f6f1;
    color: #29251f;
}

header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 25px 8%;
    background: white;
}

.logo {
    font-size: 27px;
    font-weight: bold;
    letter-spacing: 2px;
}

nav a {
    text-decoration: none;
    color: #29251f;
    margin: 0 12px;
    font-family: Arial, sans-serif;
}

.hero {
    min-height: 80vh;
    background: linear-gradient(
        rgba(0,0,0,.35),
        rgba(0,0,0,.35)
    ), url("https://images.unsplash.com/photo-1600210492486-724fe5c67fb0")
    center/cover;

    display: flex;
    align-items: center;
    padding: 8%;
    color: white;
}

.hero h1 {
    font-size: 55px;
    margin: 20px 0;
}

.hero p {
    font-size: 18px;
    line-height: 1.8;
}

.btn {
    display: inline-block;
    margin-top: 25px;
    padding: 15px 30px;
    background: #b08b59;
    color: white;
    text-decoration: none;
    font-family: Arial, sans-serif;
}

section {
    padding: 70px 8%;
    text-align: center;
}

section h2 {
    font-size: 35px;
    margin-bottom: 25px;
}

section p {
    font-family: Arial, sans-serif;
    line-height: 1.8;
}

.services {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
    margin-top: 40px;
}

.service {
    background: white;
    padding: 35px 20px;
}

footer {
    background: #29251f;
    color: white;
    text-align: center;
    padding: 30px;
}

@media(max-width:700px) {
    header {
        flex-direction: column;
        gap: 20px;
    }

    nav a {
        margin: 5px;
        font-size: 13px;
    }

    .hero h1 {
        font-size: 38px;
    }

    .services {
        grid-template-columns: 1fr;
    }
}
</style>
</head>

<body>

<header>
    <div class="logo">CASACRAFT.</div>
    <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
    </nav>
</header>

<section class="hero" id="home">
    <div>
        <p>WELCOME TO CASACRAFT STUDIO</p>
        <h1>Designing Spaces,<br>Creating Stories.</h1>
        <p>We transform ordinary spaces into extraordinary experiences<br>
        with creativity, elegance and timeless interior design.</p>
        <a class="btn" href="#services">Explore Our Work</a>
    </div>
</section>

<section id="about">
    <h2>About Our Studio</h2>
    <p>We create beautiful, comfortable and timeless spaces<br>
    that reflect your personality and lifestyle.</p>
</section>

<section id="services">
    <h2>Our Services</h2>
    <div class="services">
        <div class="service">
            <h3>Interior Design</h3>
            <p>Beautiful interiors for modern living.</p>
        </div>
        <div class="service">
            <h3>Home Decoration</h3>
            <p>Elegant details for every room.</p>
        </div>
        <div class="service">
            <h3>Space Planning</h3>
            <p>Smart and functional spaces.</p>
        </div>
    </div>
</section>

<section id="contact">
    <h2>Let's Talk</h2>
    <p>Have a project in mind? Contact our studio today.</p>
    <a class="btn" href="mailto:hello@casacraft.com">Contact Us</a>
</section>

<footer>
    <p>© 2026 CasaCraft Studio. All Rights Reserved.</p>
</footer>

</body>
</html>
