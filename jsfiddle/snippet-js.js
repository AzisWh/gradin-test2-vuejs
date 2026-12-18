const { createApp, ref, nextTick, onMounted, onUnmounted } = Vue;

createApp({
  setup() {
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

    return {
      isOpen,
      email,
      password,
      errorMessage,
      loggedInUser,
      emailInputRef,
      loginTriggerRef,
      openModal,
      closeModal,
      handleSubmit,
    };
  },
}).mount('#app');
