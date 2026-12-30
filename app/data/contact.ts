import { onMounted, ref } from 'vue'
import type { ContactLink } from '~/types'

/** Enlaces a perfiles. El email va aparte: ver `useEmail`. */
export function useContactLinks(): ContactLink[] {
  const { public: { linkedinUrl, githubUrl } } = useRuntimeConfig()

  return [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: linkedinUrl.replace(/^https?:\/\//, ''),
      href: linkedinUrl,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: githubUrl.replace(/^https?:\/\//, ''),
      href: githubUrl,
    },
  ].filter(link => link.value)
}

/** La dirección solo existe en el navegador, después de montar el componente. */
export function useEmail() {
  const { public: { emailCode } } = useRuntimeConfig()
  const address = ref('')

  onMounted(() => {
    if (!emailCode) return
    const bytes = Uint8Array.from(atob(emailCode), char => char.charCodeAt(0))
    // Se invierte por caracteres tras decodificar UTF-8, igual que al codificar.
    address.value = [...new TextDecoder().decode(bytes)].reverse().join('')
  })

  return { hasEmail: Boolean(emailCode), address }
}
