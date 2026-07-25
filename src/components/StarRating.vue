<script setup>

const props = defineProps({
  
  modelValue: {
    type: Number,
    default: 0,
  },
  
  readonly: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['rate'])

function handleClick(star) {
  if (!props.readonly) {
    emit('rate', star)
  }
}
</script>

<template>
  <div class="stars" :class="{ interactive: !readonly }">
    <button
      v-for="star in 5"
      :key="star"
      type="button"
      class="star"
      :class="{ filled: star <= Math.round(modelValue) }"
      :disabled="readonly"
      :aria-label="`Rate ${star} star${star > 1 ? 's' : ''}`"
      @click="handleClick(star)"
    >
      ★
    </button>
  </div>
</template>

<style scoped>
.stars {
  display: inline-flex;
  gap: 0.15rem;
}

.star {
  background: none;
  border: none;
  font-size: 1.4rem;
  color: #ccc;
  padding: 0;
  cursor: default;
  line-height: 1;
}

.stars.interactive .star {
  cursor: pointer;
}

.star.filled {
  color: #f39c12;
}

.stars.interactive .star:hover {
  color: #f5b041;
}
</style>