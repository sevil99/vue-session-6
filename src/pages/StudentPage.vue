<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { PASS_GRADE, students } from '../constants.js'

const route = useRoute()
const router = useRouter()

const studentId = computed(() => Number(route.params.id))
const studentIndex = computed(() => students.findIndex((student) => student.id === studentId.value))
const student = computed(() => students[studentIndex.value])
const previousStudent = computed(() => students[studentIndex.value - 1])
const nextStudent = computed(() => students[studentIndex.value + 1])
const passed = computed(() => student.value?.grade >= PASS_GRADE)

function goToStudents() {
  router.push('/students')
}

function goToStudent(id) {
  router.push({ name: 'student', params: { id } })
}

watch(
  () => route.params.id,
  (_id, _previousId, onCleanup) => {
    if (student.value) return

    const timer = setTimeout(goToStudents, 3000)
    onCleanup(() => clearTimeout(timer))
  },
  { immediate: true },
)
</script>

<template>
  <q-page class="q-pa-md">
    <q-btn
      flat
      icon="arrow_back"
      label="Назад к списку"
      class="q-mb-md"
      no-caps
      @click="goToStudents"
    />

    <div v-if="student">
      <h4 class="q-mt-none q-mb-md">{{ student.name }}</h4>
      <q-chip color="primary" text-color="white">Оценка: {{ student.grade }}</q-chip>
      <q-chip :color="passed ? 'positive' : 'negative'" text-color="white">
        {{ passed ? 'Сдал' : 'Не сдал' }}
      </q-chip>

      <div class="q-gutter-sm q-mt-md">
        <q-btn
          outline
          color="primary"
          label="Предыдущий"
          :disable="!previousStudent"
          no-caps
          @click="goToStudent(previousStudent.id)"
        />
        <q-btn
          outline
          color="primary"
          label="Следующий"
          :disable="!nextStudent"
          no-caps
          @click="goToStudent(nextStudent.id)"
        />
      </div>
    </div>

    <q-banner v-else class="bg-negative text-white">
      Студент с ID {{ route.params.id }} не найден. Переход к списку через 3 секунды.
    </q-banner>
  </q-page>
</template>
