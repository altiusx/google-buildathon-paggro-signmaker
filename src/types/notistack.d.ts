import 'notistack';

declare module 'notistack' {
  interface VariantOverrides {
    catToast: {
      headline?: string;
    };
  }
}
