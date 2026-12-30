<script setup lang="ts">
// 同行账的介绍（/travel/）。文字在 travel/text 资料夹
import PhonePicture from '../../components/PhonePicture.vue'
import { useLanguage } from '../../useLanguage.ts'
import { usePageInfo } from '../../usePageInfo.ts'
import ArticleList from '../ArticleList.vue'
import { appUrl, sourceUrl, travelTexts } from '../texts.ts'
import TravelLayout from '../TravelLayout.vue'
import SplitExample from '../SplitExample.vue'

const { code, link } = useLanguage()
const text = travelTexts[code]
const colon = code === 'en' ? ': ' : '：'

usePageInfo(text.name + colon + text.slogan, text.description)
</script>

<template>
  <TravelLayout>
    <!-- 最上面 -->
    <div class="hero">
      <div class="wrap">
        <div>
          <h1>{{ text.slogan }}</h1>
          <p>{{ text.top.lead }}</p>
          <div class="buttons">
            <a class="button" :href="appUrl">{{ text.top.start }}</a>
            <RouterLink :to="link('/travel/guide/')">{{ text.top.how }}</RouterLink>
          </div>
        </div>
        <PhonePicture :src="`/travel/img/${code}/phone.webp`" :alt="text.top.picture" />
      </div>
    </div>

    <!-- 三个步骤 -->
    <section>
      <div class="wrap">
        <h2>{{ text.steps.title }}</h2>
        <ol class="steps">
          <li v-for="step in text.steps.list" :key="step.title">
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
            <div class="step-picture" :class="step.picture">
              <img :src="`/travel/img/${code}/${step.picture}.webp`" alt="" loading="lazy">
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- 算一次给你看 -->
    <section class="soft">
      <div class="wrap"><SplitExample /></div>
    </section>

    <!-- 旅行会遇到的事 -->
    <section>
      <div class="wrap">
        <h2>{{ text.features.title }}</h2>
        <div class="features">
          <div v-for="feature in text.features.list" :key="feature.title">
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 文章 -->
    <section class="soft">
      <div class="wrap">
        <h2>{{ text.articles.title }}</h2>
        <p class="lead">{{ text.articles.lead }}</p>
        <ArticleList />
      </div>
    </section>

    <!-- 自己架设 -->
    <section>
      <div class="wrap">
        <h2>{{ text.openSource.introTitle }}</h2>
        <p class="lead">{{ text.openSource.introText }}</p>
        <p class="links">
          <RouterLink :to="link('/travel/open-source/')">{{ text.openSource.more }}</RouterLink>
          <a :href="sourceUrl">{{ text.openSource.github }}</a>
        </p>
      </div>
    </section>

    <!-- 常见问题 -->
    <section class="soft">
      <div class="wrap">
        <h2>{{ text.questions.title }}</h2>
        <dl class="questions">
          <div v-for="item in text.questions.list" :key="item.question">
            <dt>{{ item.question }}</dt>
            <dd>{{ item.answer }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- 最下面再放一次开始用 -->
    <section class="last">
      <div class="wrap">
        <h2>{{ text.slogan }}</h2>
        <a class="button" :href="appUrl">{{ text.top.start }}</a>
      </div>
    </section>
  </TravelLayout>
</template>
