export const site = {
  name: 'Microfrog',
  email: 'microfrog.dev@gmail.com',
  cvFile: '',
  itch: 'https://microfrogdev.itch.io/',
  github: 'https://github.com/MicroFrogStudios',
};

export function localPath(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}