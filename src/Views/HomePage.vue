<script setup>
import { ref, onMounted } from 'vue';

let theTaill = ref(0);
function taillet() {
  theTaill.value += 10;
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
  <h2><button @click="$router.push('/new-page')">NySide</button></h2>
  
  <h1>Hei, Vue! {{ theTaill }}</h1>
  <input v-model="newPersonBeeingAdded.navn" placeholder="Navn"><br>
  <input v-model="newPersonBeeingAdded.kallenavn" placeholder="Kallenavn"><br>
  <input v-model="newPersonBeeingAdded.stedsnavn" placeholder="Stedsnavn"><br>
  <input v-model.number="newPersonBeeingAdded.alder" placeholder="Alder"><br>
  <input v-model="newPersonBeeingAdded.humør" placeholder="Humør"><br>
  <input v-model="newPersonBeeingAdded.slagord" placeholder="Slagord"><br>
  <button @click="taillet">Klikk her for å plusse</button>
  <br>
  <br>
  <input style="width: 230px;" placeholder="Velg indexnr på navn som skal slettes">
  <br>
  <button @click="deletePeople">Slett folk</button>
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