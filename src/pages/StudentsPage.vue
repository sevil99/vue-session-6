<script setup>
import { ref, computed } from 'vue'
import { students } from '../constants.js'

const search = ref('')

const columns = [
  { name: 'name', label: 'Имя', field: 'name', align: 'left', sortable: true },
  { name: 'grade', label: 'Оценка', field: 'grade', align: 'center', sortable: true },
  { name: 'actions', label: 'Действия', field: 'actions', align: 'right' },
]

const filteredStudents = computed(() => {
  const query = (search.value || '').trim().toLowerCase()
  return students.filter((student) => student.name.toLowerCase().includes(query))
})
</script>

<template>
  <q-page class="q-pa-md">
    <q-table
      title="Список студентов"
      :rows="filteredStudents"
      :columns="columns"
      row-key="id"
      no-data-label="Ничего не найдено"
      flat
      bordered
    >
      <template #top-right>
        <q-input v-model="search" label="Поиск по имени" outlined dense clearable>
          <template #prepend>
            <q-icon name="search" />
          </template>
        </q-input>
      </template>

      <template #body-cell-actions="props">
        <q-td :props="props">
          <q-btn
            flat
            color="primary"
            label="Подробнее"
            :to="{ name: 'student', params: { id: props.row.id } }"
            no-caps
          />
        </q-td>
      </template>
    </q-table>
  </q-page>
</template>
