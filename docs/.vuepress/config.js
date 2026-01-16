import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'

export default defineUserConfig({
  lang: 'es-ES',

  head: [
    ['link', { rel: 'icon', href: 'https://cdn.worldvectorlogo.com/logos/prisma-2.svg' }]
  ],

  title: 'Curso Completo de Prisma',
  description: 'De Principiante a Experto con Prisma ORM',

  theme: defaultTheme({
    logo: 'https://cdn.worldvectorlogo.com/logos/prisma-2.svg',
    navbar: [
      { text: 'Inicio', link: '/' },
      { text: 'Empezar', link: '/module-01/1.1-introduccion' },
    ],
    sidebar: {
      '/': [
        {
          text: 'Módulo 1: Fundamentos',
          collapsible: true,
          children: [
            '/module-01/1.1-introduccion.md',
            '/module-01/1.2-configuracion.md',
            '/module-01/1.3-schema.md',
            '/module-01/1.4-migrate.md',
            '/module-01/1.5-client-read.md',
            '/module-01/1.6-client-write.md',
          ],
        },
        {
          text: 'Módulo 2: Relaciones',
          collapsible: true,
          children: [
            '/module-02/2.1-relaciones.md',
            '/module-02/2.2-consultas.md',
            '/module-02/2.3-filtrado.md',
            '/module-02/2.4-enums.md',
            '/module-02/2.5-validaciones.md',
            '/module-02/2.6-many-to-many.md',
          ],
        },
        {
          text: 'Módulo 3: Migraciones',
          collapsible: true,
          children: [
            '/module-03/3.1-migrate.md',
            '/module-03/3.2-cambios-seguros.md',
            '/module-03/3.3-produccion.md',
            '/module-03/3.4-introspection.md',
            '/module-03/3.5-seeding.md',
          ],
        },
        {
          text: 'Módulo 4: Consultas Avanzadas',
          collapsible: true,
          children: [
            '/module-04/4.1-filtrado-orden.md',
            '/module-04/4.2-paginacion.md',
            '/module-04/4.3-agregaciones.md',
            '/module-04/4.4-transacciones.md',
            '/module-04/4.5-raw-queries.md',
            '/module-04/4.6-optimizacion.md',
          ],
        },
        {
          text: 'Módulo 5: Caché y Performance',
          collapsible: true,
          children: [
            '/module-05/5.1-cache.md',
            '/module-05/5.2-accelerate.md',
            '/module-05/5.3-extensions.md',
          ],
        },
        {
          text: 'Módulo 6: Errores y Validación',
          collapsible: true,
          children: [
            '/module-06/6.1-errores-prisma.md',
            '/module-06/6.2-validacion.md',
            '/module-06/6.3-manejo-global.md',
            '/module-06/6.4-testing-errores.md',
          ],
        },
        {
          text: 'Módulo 7: Auth y Seguridad',
          collapsible: true,
          children: [
            '/module-07/7.1-autenticacion.md',
            '/module-07/7.2-autorizacion.md',
            '/module-07/7.3-seguridad-avanzada.md',
            '/module-07/7.4-librerias-auth.md',
          ],
        },
        {
          text: 'Módulo 8: Testing',
          collapsible: true,
          children: [
            '/module-08/8.1-unit-testing.md',
            '/module-08/8.2-integration-testing.md',
            '/module-08/8.3-e2e-testing.md',
            '/module-08/8.4-cicd.md',
          ],
        },
        {
          text: 'Módulo 9: Frameworks',
          collapsible: true,
          children: [
            '/module-09/9.1-express.md',
            '/module-09/9.2-nextjs.md',
            '/module-09/9.3-nestjs.md',
            '/module-09/9.4-graphql.md',
            '/module-09/9.5-otros.md',
          ],
        },
        {
          text: 'Módulo 10: Despliegue',
          collapsible: true,
          children: [
            '/module-10/10.1-vercel.md',
            '/module-10/10.2-railway.md',
            '/module-10/10.3-tradicional.md',
            '/module-10/10.4-monitoreo.md',
            '/module-10/10.5-optimizacion.md',
          ],
        },
        {
          text: 'Módulo 11: Patrones Avanzados',
          collapsible: true,
          children: [
            '/module-11/11.1-arquitectura.md',
            '/module-11/11.2-data-modeling.md',
            '/module-11/11.3-performance.md',
            '/module-11/11.4-integridad.md',
            '/module-11/11.5-migraciones-complejas.md',
          ],
        },
        {
          text: 'Módulo 12: Capstone',
          collapsible: true,
          children: [
            '/module-12/12.1-diseno.md',
            '/module-12/12.2-implementacion.md',
            '/module-12/12.3-despliegue.md',
            '/module-12/12.4-cierre.md',
          ],
        },
      ],
    },
  }),

  bundler: viteBundler(),
})
