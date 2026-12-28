<script setup lang="ts">
// 介绍页的算账例子：四个人先付了多少，最后谁要付给谁。数字是算出来的，改 paid 就会跟着变
import { useLanguage } from '../useLanguage.ts'
import { travelTexts } from './texts.ts'

const { code, link } = useLanguage()
const text = travelTexts[code].example

const paid = [480, 120, 200, 0] // 四个人各先付了多少
const share = paid.reduce((sum, amount) => sum + amount, 0) / paid.length // 每个人应该出多少

const people = text.people.map((name, i) => ({ name, paid: paid[i], difference: paid[i] - share }))
const receiver = people[0] // 只有第一个人多付，所以大家都付给他
const payers = people.filter((person) => person.difference < 0).sort((a, b) => a.difference - b.difference)

function differenceText({ difference }: { difference: number }) {
  if (difference > 0) return `${text.getBack} ${difference}`
  if (difference < 0) return `${text.stillOwes} ${-difference}`
  return text.even
}
</script>

<template>
  <div class="example">
    <div class="example-text">
      <h2>{{ text.title }}</h2>
      <p class="lead">{{ text.text }}</p>
    </div>

    <table>
      <thead>
        <tr>
          <th>{{ text.columns.person }}</th>
          <th>{{ text.columns.paid }}</th>
          <th>{{ text.columns.share }}</th>
          <th>{{ text.columns.difference }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="person in people" :key="person.name">
          <td>{{ person.name }}</td>
          <td>RM {{ person.paid }}</td>
          <td>RM {{ share }}</td>
          <td :class="{ green: person.difference > 0, red: person.difference < 0 }">{{ differenceText(person) }}</td>
        </tr>
      </tbody>
    </table>

    <div class="example-result">
      <ul>
        <li v-for="person in payers" :key="person.name">
          <span>{{ person.name }} {{ text.paysTo }} {{ receiver.name }}</span>
          <span>RM {{ -person.difference }}</span>
        </li>
      </ul>
      <RouterLink :to="link('/travel/read/split-bills/')">{{ text.more }}</RouterLink>
    </div>
  </div>
</template>
