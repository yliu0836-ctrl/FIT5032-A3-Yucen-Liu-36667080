<script setup>
import { ref } from 'vue'
import { sanitizeInput, isWithinLength } from '../utils/security.js'


const messages = ref([])
const newMessage = ref('')

function addMessage() {
  const raw = newMessage.value
  // 长度校验(模拟服务端限制)
  if (!isWithinLength(raw, 300)) {
    return
  }
  // 净化后再存储
  const clean = sanitizeInput(raw)
  if (clean === '') {
    return
  }
  messages.value.push(clean)
  newMessage.value = ''
}
</script>

<template>
  <main class="page">
    <h1>About ElderConnect</h1>
    <p>
      ElderConnect Health Foundation is a non-profit dedicated to improving the
      health and wellbeing of older adults who are socially isolated or have
      mobility challenges.
    </p>
    <p>
      Our platform brings together telehealth consultations, a service locator,
      and chronic-care reminders in one accessible, easy-to-use place.
    </p>

    <section class="feedback">
      <h2>Leave us a comment</h2>
      <div class="field">
        <label for="comment">Your comment</label>
        <input
          id="comment"
          v-model="newMessage"
          type="text"
          placeholder="Share your thoughts..."
          @keyup.enter="addMessage"
        />
      </div>
      <button class="submit-btn" @click="addMessage">Post comment</button>

      <ul v-if="messages.length > 0" class="comment-list">
        <li v-for="(msg, index) in messages" :key="index" class="comment">
          {{ msg }}
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.feedback {
  margin-top: 2.5rem;
  border-top: 1px solid #d0d3d4;
  padding-top: 1.5rem;
}

.feedback h2 {
  color: #1a5276;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  max-width: 400px;
  margin-bottom: 1rem;
}

.field label {
  font-weight: bold;
  color: #1a5276;
}

.field input {
  padding: 0.6rem;
  border: 1px solid #999;
  border-radius: 6px;
  font-size: 1rem;
}

.submit-btn {
  background: #1a5276;
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
}

.comment-list {
  list-style: none;
  padding: 0;
  margin-top: 1.5rem;
}

.comment {
  background: #f4f6f7;
  border-left: 3px solid #1a5276;
  padding: 0.75rem 1rem;
  margin-bottom: 0.5rem;
  border-radius: 4px;
  word-break: break-word;
}
</style>