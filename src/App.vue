<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue';

const DEMO_EMAIL = 'test@gmail.com';
const DEMO_PASSWORD = 'test@gmail.com';

const isOpen = ref(false);
const email = ref('');
const password = ref('');
const errorMessage = ref('');
const loggedInUser = ref('');
const emailInputRef = ref(null);
const loginTriggerRef = ref(null);

const openModal = async () => {
  email.value = '';
  password.value = '';
  errorMessage.value = '';
  isOpen.value = true;
  await nextTick();
  emailInputRef.value?.focus();
};

const closeModal = () => {
  if (!isOpen.value) return;
  isOpen.value = false;
  loginTriggerRef.value?.focus();
};

const handleSubmit = () => {
  const normalizedEmail = email.value.trim().toLowerCase();
  if (normalizedEmail !== DEMO_EMAIL || password.value !== DEMO_PASSWORD) {
    errorMessage.value = 'Email atau password salah. Gunakan test@gmail.com.';
    return;
  }

  errorMessage.value = '';
  loggedInUser.value = DEMO_EMAIL;
  closeModal();
};

const handleKeydown = (event) => {
  if (event.key === 'Escape' && isOpen.value) {
    closeModal();
  }
};

onMounted(() => {
  document.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <nav>
    <div class="container">
      <span v-if="loggedInUser" class="nav-status" role="status" aria-live="polite">
        Login berhasil: {{ loggedInUser }}
      </span>
      <button
        ref="loginTriggerRef"
        type="button"
        class="nav-login-btn"
        @click="openModal"
      >
        Login
      </button>
    </div>
  </nav>

  <Transition name="modal">
    <div
      v-if="isOpen"
      class="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      @click.self="closeModal"
    >
      <div class="modal-box">
        <button
          type="button"
          class="modal-close"
          aria-label="Tutup modal"
          @click="closeModal"
        >
          &times;
        </button>

        <h2 id="modalTitle" class="modal-title">Login</h2>

        <p v-if="errorMessage" class="form-error" role="alert">
          {{ errorMessage }}
        </p>

        <form @submit.prevent="handleSubmit">
          <div class="form-control">
            <label for="email">Email</label>
            <input
              ref="emailInputRef"
              v-model="email"
              type="email"
              id="email"
              name="email"
              placeholder="test@gmail.com"
              class="form-input"
              autocomplete="email"
              required
            />
          </div>
          <div class="form-control">
            <label for="password">Password</label>
            <input
              v-model="password"
              type="password"
              id="password"
              name="password"
              placeholder="test@gmail.com"
              class="form-input"
              autocomplete="current-password"
              required
            />
          </div>
          <div class="modal-actions">
            <button type="button" class="btn" @click="closeModal">
              Batal
            </button>
            <button type="submit" class="btn btn-primary">
              Masuk
            </button>
          </div>
        </form>
      </div>
    </div>
  </Transition>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  font-family: arial, sans-serif;
  margin: 0;
}

nav {
  background-color: #2277FF;
  color: white;
}

.container {
  width: 100%;
  margin: 0 auto;
}

nav .container {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.75rem;
}

.nav-status {
  font-size: 0.875rem;
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.16);
  padding: 0.35rem 0.75rem;
  border-radius: 9999px;
}

.form-error {
  margin: 0 0 1rem;
  padding: 0.6rem 0.85rem;
  border: 1px solid #f5c2c7;
  border-radius: 0.25rem;
  background-color: #f8d7da;
  color: #842029;
  font-size: 0.85rem;
  line-height: 1.4;
}

.nav-login-btn {
  padding: 0.75rem 1.25rem;
  display: inline-block;
  background: transparent;
  border: none;
  color: white;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 150ms ease;
}

.nav-login-btn:hover {
  background-color: rgba(255, 255, 255, 0.14);
}

.modal {
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  position: fixed;
  inset: 0;
  justify-content: center;
  align-items: center;
  padding: 1rem;
}

.modal-box {
  position: relative;
  background-color: white;
  width: 100%;
  max-width: 24rem;
  padding: 1.5rem;
  border-radius: 0.35rem;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 220ms ease;
}

.modal-enter-active .modal-box,
.modal-leave-active .modal-box {
  transition: transform 240ms cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-box,
.modal-leave-to .modal-box {
  transform: translateY(-12px) scale(0.96);
}

.modal-title {
  margin: 0 0 1rem;
  font-size: 1.125rem;
  color: #1f2937;
}

.modal-close {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  width: 2rem;
  height: 2rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 0.25rem;
  background: transparent;
  color: #555;
  font-size: 1.35rem;
  line-height: 1;
  cursor: pointer;
  transition: background-color 150ms ease, color 150ms ease;
}

.modal-close:hover {
  background-color: #f0f0f0;
  color: #111;
}

.form-control {
  margin-bottom: 1rem;
}

.form-control label {
  display: block;
  margin-bottom: 0.35rem;
  font-weight: 500;
  font-size: 0.875rem;
  color: #222;
}

.form-input {
  border: 1px solid #ccc;
  border-radius: 0.2rem;
  display: block;
  padding: 0.5rem 0.85rem;
  width: 100%;
  font-size: 0.95rem;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
  margin-top: 1.25rem;
}

.btn {
  border: 1px solid #d5d5d5;
  border-radius: 0.2rem;
  padding: 0.5rem 1rem;
  background-color: #EEEEEE;
  color: #222;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 150ms ease, border-color 150ms ease;
}

.btn:hover {
  background-color: #e2e2e2;
}

.btn-primary {
  border-color: #2277FF;
  background-color: #2277FF;
  color: white;
}

.btn-primary:hover {
  border-color: #155ed6;
  background-color: #155ed6;
}

:focus-visible {
  outline: 2px solid #2277FF;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .modal-enter-active,
  .modal-leave-active,
  .modal-enter-active .modal-box,
  .modal-leave-active .modal-box {
    transition: none;
  }
}
</style>
