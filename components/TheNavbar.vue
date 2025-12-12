<template>
  <nav class="navbar">
    <div class="navbar-container">
      <NuxtLink to="/" class="navbar-logo">
        <img src="/favicon.ico" alt="Logo" class="logo-img" />
        Coleccionista
      </NuxtLink>
      <div class="navbar-links">
        <NuxtLink to="/" class="nav-link">Home</NuxtLink>
        <NuxtLink to="/search" class="nav-link">Cerca</NuxtLink>
        <NuxtLink to="/favorites" class="nav-link">Favorits</NuxtLink>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: #2c3e50;
  padding: 0 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  height: 60px;
  display: flex;
  align-items: center;
}

.navbar-container {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar-logo {
  color: #ecf0f1;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: bold;
  display: flex;
  align-items: center;
}

.logo-img {
  height: 30px;
  width: 30px;
  margin-right: 10px;
}

.navbar-links {
  display: flex;
  gap: 1.5rem;
}

.nav-link {
  color: #bdc3c7;
  text-decoration: none;
  font-size: 1rem;
  padding: 5px 0;
  position: relative;
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: #ecf0f1;
}

/* Style for the active link */
.nav-link.router-link-exact-active {
  color: #ffffff;
  font-weight: 500;
}

/* Underline effect for active link */
.nav-link.router-link-exact-active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #3498db;
}
</style>