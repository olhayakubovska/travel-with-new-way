// import { CollectionConfig } from 'payload/types'

// export const Stories: CollectionConfig = {
//   slug: 'stories',
//   admin: {
//     useAsTitle: 'title',
//     defaultColumns: ['title', 'author', 'publishedDate', 'status'],
//     group: 'Content',
//   },
//   access: {
//     read: () => true,
//   },
//   fields: [
//     {
//       name: 'title',
//       type: 'text',
//       required: true,
//       localized: true,
//     },
//     {
//       name: 'slug',
//       type: 'text',
//       required: true,
//       unique: true,
//       admin: {
//         position: 'sidebar',
//       },
//     },
//     {
//       name: 'status',
//       type: 'select',
//       required: true,
//       defaultValue: 'draft',
//       options: [
//         { label: 'Draft', value: 'draft' },
//         { label: 'Published', value: 'published' },
//       ],
//       admin: {
//         position: 'sidebar',
//       },
//     },
//     {
//       name: 'featured',
//       type: 'checkbox',
//       defaultValue: false,
//       admin: {
//         position: 'sidebar',
//       },
//     },
//     {
//       name: 'featuredImage',
//       type: 'upload',
//       relationTo: 'media',
//       required: true,
//     },
//     {
//       name: 'excerpt',
//       type: 'textarea',
//       required: true,
//       localized: true,
//     },
//     {
//       name: 'content',
//       type: 'richText',
//       required: true,
//       localized: true,
//     },
//     {
//       name: 'author',
//       type: 'relationship',
//       relationTo: 'users',
//       required: true,
//     },
//     {
//       name: 'categories',
//       type: 'relationship',
//       relationTo: 'categories',
//       hasMany: true,
//     },
//     {
//       name: 'relatedTours',
//       type: 'relationship',
//       relationTo: 'tours',
//       hasMany: true,
//     },
//     {
//       name: 'publishedDate',
//       type: 'date',
//       admin: {
//         position: 'sidebar',
//       },
//     },
//     {
//       name: 'seo',
//       type: 'group',
//       fields: [
//         {
//           name: 'title',
//           type: 'text',
//           localized: true,
//         },
//         {
//           name: 'description',
//           type: 'textarea',
//           localized: true,
//         },
//         {
//           name: 'keywords',
//           type: 'text',
//           localized: true,
//         },
//       ],
//     },
//   ],
//   timestamps: true,
// }
