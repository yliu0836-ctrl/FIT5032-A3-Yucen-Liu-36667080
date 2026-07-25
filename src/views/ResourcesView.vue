<script setup>
import { ref, computed } from 'vue'

const articles = [
  {
    id: 1,
    title: 'Managing High Blood Pressure',
    category: 'Chronic Care',
    summary: 'Simple daily habits to keep your blood pressure in a healthy range.',
  },
  {
    id: 2,
    title: 'Staying Active After 65',
    category: 'Wellbeing',
    summary: 'Gentle exercises you can do safely at home to stay mobile.',
  },
  {
    id: 3,
    title: 'How to Book a Telehealth Appointment',
    category: 'Using ElderConnect',
    summary: 'A step-by-step guide to booking your first online consultation.',
  },
  {
    id: 4,
    title: 'Understanding Your Medications',
    category: 'Chronic Care',
    summary: 'Tips for keeping track of medications and avoiding mistakes.',
  },
  {
    id: 5,
    title: 'Eating Well on a Budget',
    category: 'Wellbeing',
    summary: 'Affordable, nutritious meal ideas for one or two people.',
  },
]

const categories = ['All', ...new Set(articles.map((a) => a.category))]

const selectedCategory = ref('All')

const filteredArticles = computed(() => {
  if (selectedCategory.value === 'All') {
    return articles
  }
  return articles.filter((a) => a.category === selectedCategory.value)
})
</script>

<template>
  <main class="page">
    <h1>Resources</h1>
    <p>Plain-language health articles, FAQs, and video guides.</p>

    <div class="filters">
      <button
        v-for="cat in categories"
        :key="cat"
        class="filter-btn"
        :class="{ active: selectedCategory === cat }"
        @click="selectedCategory = cat"
      >
        {{ cat }}
      </button>
    </div>

    <div class="article-list">
      <article
        v-for="article in filteredArticles"
        :key="article.id"
        class="article-card"
      >
        <span class="badge">{{ article.category }}</span>
        <h2>{{ article.title }}</h2>
        <p>{{ article.summary }}</p>
      </article>
    </div>
  </main>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 1.5rem 0;
}

.filter-btn {
  padding: 0.5rem 1rem;
  border: 1px solid #1a5276;
  background: white;
  color: #1a5276;
  border-radius: 20px;
  cursor: pointer;
  font-size: 1rem;
}

.filter-btn.active {
  background: #1a5276;
  color: white;
}

.article-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.article-card {
  border: 1px solid #d0d3d4;
  border-radius: 8px;
  padding: 1.5rem;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.badge {
  display: inline-block;
  background: #eaf2f8;
  color: #1a5276;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  font-size: 0.8rem;
  margin-bottom: 0.5rem;
}

.article-card h2 {
  color: #1a5276;
  font-size: 1.2rem;
  margin: 0.3rem 0;
}
</style>