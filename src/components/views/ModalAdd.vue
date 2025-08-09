<template>
    <main>
        <!-- Modal -->
        <div class="modal fade" id="modalAdd" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered" >
                <div class="modal-content">
                    <div class="modal-header">
                        <h1 class="modal-title fs-5 text-primary" id="exampleModalLabel" >Add User</h1>
                    </div>
                    <div class="modal-body">
                        <form action="" @submit.prevent>
                            <div class="mb-3">
                                <label for="name" class="form-label" >Name</label>
                                <input type="text" class="form-control" id="name" autocomplete="off" v-model="homeStore.form.name"
                                :class="homeStore.validate.name.$error ? 'is-invalid' : ''"
                                >
                                <div class="invalid-feedback" v-if="homeStore.validate.name.$error">{{ homeStore.validate.name.$errors[0].$message }}</div>
                            </div>
                            <div class="mb-3">
                                <label for="email" class="form-label">Email</label>
                                <input type="email" class="form-control" id="email" autocomplete="off" v-model="homeStore.form.email"
                                :class="homeStore.validate.email.$error ? 'is-invalid' : ''"
                                >
                                <div class="invalid-feedback" v-if="homeStore.validate.email.$error">{{ homeStore.validate.email.$errors[0].$message }}</div>
                            </div>
                            <div class="mb-3">
                                <label for="password" class="form-label">Password</label>
                                <input type="password" class="form-control" id="password" autocomplete="off" v-model="homeStore.form.password"
                                :class="homeStore.validate.password.$error ? 'is-invalid' : ''"
                                >
                                <div class="invalid-feedback" v-if="homeStore.validate.password.$error">{{ homeStore.validate.password.$errors[0].$message }}</div>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" @click="onClose()">Cancel</button>
                        <button type="submit" class="btn btn-primary" @click="onAddData()">Add</button>
                    </div>
                </div>
            </div>
        </div>
    </main>
</template>
<script setup>
    import { useHomeStore } from '@/stores/homeStore';
    import { Modal } from 'bootstrap';
    import { computed, onMounted, ref } from 'vue';
    import useVuelidate from '@vuelidate/core';
    import { email, required, minLength, helpers } from '@vuelidate/validators';
    const homeStore = useHomeStore();
    onMounted(() => {
        homeStore.mdl_add = Modal.getOrCreateInstance(document.getElementById('modalAdd'));
    })
    // Custom required validator with specific message for name field
    const nameRequired = helpers.withMessage('Name is required', required);
    
    const rule = computed(() => ({
        name: {
            required: nameRequired
        },
        email: {
            required,
            email
        },
        password: {
            required,
            minLength: minLength(8),
        }
    }))
    homeStore.validate = useVuelidate(rule, homeStore.form);
    const onAddData = () => {
        homeStore.validate.$validate();
        console.log(homeStore.validate.$validate())
        // console.log(homeStore.validate.name.$errors[0].$message)
        // console.log(homeStore.validate.name.$error)
        // console.log(homeStore.validate.$error)
        if (homeStore.validate.$error){
            return
        }
        alert('User add successfully!')
    }
    const onClose = () => {
        homeStore.validate.$reset();
        homeStore.mdl_add.hide();   
    }

</script>