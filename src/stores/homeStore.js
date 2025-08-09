import { defineStore } from 'pinia'
export const useHomeStore = defineStore('home', {
    state: () => ({
        mdl_add: null,
        form: {
            name: null,
            email: null,
            password: null
        },
        validate: null
    })
})