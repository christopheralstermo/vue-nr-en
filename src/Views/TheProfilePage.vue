<script setup>

import { ref, onMounted } from 'vue';

const profileList = ref([]);

const newProfileBeeinAdded = ref({
  name: "",
  bio: "",
  pic: "",
})

async function fetchProfile(){
  const response = await fetch('http://localhost:5187/api/users');
  profileList.value = await response.json();
}


onMounted(fetchProfile)
</script>
<template>

  Her er den nye siden

  <h1><button @click="$router.push('/')">Gammel side</button></h1>
  <table>
    <tr>
      <td v-for="person in profileList" :key="person.id">
        {{person.id}} {{ person.name }}
      </td>
    </tr>
  </table>

</template>