type AdminConfig = {
  useAsTitle: string;
  group?: string;
  description?: string;
};

type SelectOption = {
  label: string;
  value: string;
};

type Field =
  | {
      name: string;
      type: 'text' | 'textarea' | 'email' | 'password';
      required?: boolean;
      defaultValue?: string;
    }
  | {
      name: string;
      type: 'select';
      required?: boolean;
      defaultValue?: string;
      options: SelectOption[];
    }
  | {
      name: string;
      type: 'upload';
      relationTo: string;
      required?: boolean;
    };

export type CollectionConfig = {
  slug: string;
  auth?: boolean;
  admin?: AdminConfig;
  fields: Field[];
};

// Пример использования для Users
export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
    group: 'Admin',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'user',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'User', value: 'user' },
      ],
    },
    {
      name: 'avatar',
      type: 'upload',
      relationTo: 'media',
    },
  ],
};
