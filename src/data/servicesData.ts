export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  badge?: string;
  borderColorClass: string; 
}

export const servicesData: ServiceItem[] = [
  {
    id: "psicologia",
    title: "Psicología",
    description: "Espacio de escucha y acompañamiento terapéutico.",
    image: "/assets/psicologia.jpg",
    imageAlt: "Espacio de psicología y acompañamiento terapéutico",
    borderColorClass: "border-t-primary"
  },
];