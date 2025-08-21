<script setup>
import { ref, onMounted } from 'vue';

let theTaill = ref(0);
let ekstraTaillet = 0;
function taillet(number) {
  theTaill.value += number;
}

const folk = ref([]);
const newPersonBeeingAdded = ref({
  navn: '',
  kallenavn: '',
  stedsnavn: '',
  alder: 0,
  humør: '',
  slagord: ''
})


async function fetchFolk() {
  const response = await fetch('http://localhost:5187/api/rarefolk');
  folk.value = await response.json();
}

async function addPeople() {

  const response = await fetch('http://localhost:5187/api/rarefolk', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newPersonBeeingAdded.value)
  });

  newPersonBeeingAdded.value = { navn: '', kallenavn: '', stedsnavn: '', alder: 0, humør: '', slagord: '' }; // Tøm skjema
  await fetchFolk(); // Oppdater listen
}

async function deletePeople(id){
  const response = await fetch(`http://localhost:5187/api/rarefolk/${id}`, {
    method: 'DELETE',
  });

  await fetchFolk();

}


onMounted(fetchFolk);
</script>

<template>
  <h2><button @click="$router.push('/profiles')">NySide</button></h2>
  
  <h1>The BIG App {{ theTaill }}</h1>
  <br>
  <input style="width: 150px;" v-model.number="ekstraTaillet" placeholder="Velg tall som skal plusses">
  <br>
  <button @click="taillet(ekstraTaillet)">Klikk her for å plusse</button>
  <br><br>
  <input v-model="newPersonBeeingAdded.navn" placeholder="Navn"><br>
  <input v-model="newPersonBeeingAdded.kallenavn" placeholder="Kallenavn"><br>
  <input v-model="newPersonBeeingAdded.stedsnavn" placeholder="Stedsnavn"><br>
  <input v-model.number="newPersonBeeingAdded.alder" placeholder="Alder"><br>
  <input v-model="newPersonBeeingAdded.humør" placeholder="Humør"><br>
  <input v-model="newPersonBeeingAdded.slagord" placeholder="Slagord"><br>
  <button @click="addPeople">Klikk her for å adde nye folk</button>
  <h2>Rare Folk</h2>
  <table>
    <tr>
      <td v-for="person in folk" :key="person.id">
        {{person.id}} {{ person.navn }} ({{ person.kallenavn }}) fra {{ person.stedsnavn }} - {{ person.slagord }}
        <button @click="deletePeople(person.id)">Delete</button>
      </td>
    </tr>
  </table>
</template>