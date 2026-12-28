<script setup lang="ts">
// 介绍页的算账例子：四个人先付了多少，最后谁要付给谁。币别和金额写在 text/ 的 example 里，其他数字是算出来的，会跟着变
import { useLanguage } from '../useLanguage.ts'
import { travelTexts } from './texts.ts'

const { code, link } = useLanguage()
const text = travelTexts[code].example

const paid = text.paid // 四个人各先付了多少
const share = paid.reduce((sum, amount) => sum + amount, 0) / paid.length // 每个人应该出多少

const people = text.people.map((name, i) => ({ name, paid: paid[i], difference: paid[i] - share }))
const receiver = people[0] // 只有第一个人多付，所以大家都付给他
const payers = people.filter((person) => person.difference < 0).sort((a, b) => a.difference - b.difference)

// 加上千位的逗号，例如 12000 变成 12,000
function comma(amount: number) {
  return amount.toLocaleString('en-US')
}

function differenceText({ difference }: { difference: number }) {
  if (difference > 0) return `${text.getBack} ${comma(difference)}`
  if (difference < 0) return `${text.stillOwes} ${comma(-difference)}`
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
          <td><span class="money">{{ text.money }} </span>{{ comma(person.paid) }}</td>
          <td><span class="money">{{ text.money }} </span>{{ comma(share) }}</td>
          <td :class="{ green: person.difference > 0, red: person.difference < 0 }">{{ differenceText(person) }}</td>
        </tr>
      </tbody>
    </table>

    <div class="example-result">
      <ul>
        <li v-for="person in payers" :key="person.name">
          <span>{{ person.name }} {{ text.paysTo }} {{ receiver.name }}</span>
          <span>{{ text.money }} {{ comma(-person.difference) }}</span>
        </li>
      </ul>
      <RouterLink :to="link('/travel/read/split-bills/')">{{ text.more }}</RouterLink>
    </div>
  </div>
</template>
