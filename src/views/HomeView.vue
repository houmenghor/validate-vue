<script setup>
  import {useHomeStore} from '@/stores/homeStore'
  import ModalAdd from '@/components/views/ModalAdd.vue'
  const homeStore = useHomeStore();
  const showModal = () => {
    homeStore.mdl_add.show();
  }
</script>

<template>
  <main>
    <div class="container">
      <div class="row mt-3">
        <div class="d-flex justify-content-center align-items-center">
          <div class="col-6 d-flex justify-content-start">
            <h1 class="fs-3 text-primary fw-bold">Validate</h1>
          </div>
          <div class="col-6  d-flex justify-content-end">
            <button type="button" class="btn btn-primary" @click="showModal()">
              Add data
            </button>
          </div>
        </div>
      </div>
    </div>
    <ModalAdd />
  </main>
</template>
