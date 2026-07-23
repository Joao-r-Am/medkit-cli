import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Appointments from './index.vue'

describe('Appointments', () => {
  it('deve renderizar corretamente', () => {
    const wrapper = mount(Appointments)
    expect(wrapper.exists()).toBe(true)
  })
})
