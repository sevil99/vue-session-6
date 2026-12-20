<script setup>
import { students } from '../constants.js'
</script>

<template>
  <q-page class="q-pa-md">
    <h4 class="q-mt-none">Список студентов</h4>
    <q-list bordered separator>
      <q-item
        v-for="student in students"
        :key="student.id"
        clickable
        v-ripple
        :to="{ name: 'student', params: { id: student.id } }"
      >
        <q-item-section>{{ student.name }}</q-item-section>
        <q-item-section side>
          <q-icon name="chevron_right" />
        </q-item-section>
      </q-item>
    </q-list>
  </q-page>
</template>
