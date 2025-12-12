<template>
  <h1>Home Page</h1>
  <p>
    Per veure la pàgina de detall, necessites anar a una ruta dinàmica. Aquí hi ha un exemple:
    <NuxtLink :to="{ name: 'item-id', params: { id: 1 } }">Veure Item 1</NuxtLink>
  </p>
</template>
