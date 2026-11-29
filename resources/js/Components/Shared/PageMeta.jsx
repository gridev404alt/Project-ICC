import { Head } from "@inertiajs/react";

export default function PageMeta({ title, description, keywords }) {
  return (
    <Head>
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
    </Head>
  );
}
