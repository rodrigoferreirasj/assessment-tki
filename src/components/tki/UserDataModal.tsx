
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useUser, type UserData } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import emailjs from '@emailjs/browser';
import { useToast } from "@/hooks/use-toast";


const userDataSchema = z.object({
  fullName: z.string().min(3, { message: "Nome completo é obrigatório (mínimo 3 caracteres)." }),
  company: z.preprocess(
    (val) => (val === "" ? undefined : String(val).trim() === "" ? undefined : val),
    z.string().min(2, { message: "Empresa deve ter pelo menos 2 caracteres, se informada." }).optional()
  ),
  position: z.preprocess(
    (val) => (val === "" ? undefined : String(val).trim() === "" ? undefined : val),
    z.string().min(2, { message: "Cargo deve ter pelo menos 2 caracteres, se informado." }).optional()
  ),
  email: z.string().email({ message: "Por favor, insira um e-mail válido." }),
  whatsapp: z.preprocess(
    (val) => (val === "" ? undefined : String(val).trim() === "" ? undefined : val),
    z.string()
      .regex(/^\+?[1-9]\d{1,14}$/, { message: "Formato de Whatsapp inválido, se informado."})
      .optional()
  ),
});

type UserDataFormValues = z.infer<typeof userDataSchema>;

interface UserDataModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onFormSubmit: () => void;
}

export function UserDataModal({ isOpen, onOpenChange, onFormSubmit }: UserDataModalProps) {
  const { setUserData } = useUser();
  const { toast } = useToast();


  const form = useForm<UserDataFormValues>({
    resolver: zodResolver(userDataSchema),
    defaultValues: {
      fullName: "",
      company: "",
      position: "",
      email: "",
      whatsapp: "",
    },
  });

  async function onSubmit(data: UserDataFormValues) {
    setUserData(data);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (serviceId && templateId && publicKey && templateId !== "YOUR_TEMPLATE_ID_HERE") {
      try {
        await emailjs.send(serviceId, templateId, {
          fullName: data.fullName,
          company: data.company || "N/A",
          position: data.position || "N/A",
          email: data.email,
          whatsapp: data.whatsapp || "N/A",
        }, publicKey);
        console.log('User data sent via EmailJS successfully!');
      } catch (error) {
        console.error('Failed to send user data via EmailJS:', error);
        toast({
          variant: "destructive",
          title: "Erro no Envio de Dados",
          description: "Houve um problema ao tentar enviar seus dados. Por favor, tente novamente mais tarde.",
        });
      }
    } else {
      console.warn('EmailJS environment variables are not fully configured. Skipping email send.');
      if (templateId === "YOUR_TEMPLATE_ID_HERE") {
        console.warn("EmailJS Template ID is set to placeholder 'YOUR_TEMPLATE_ID_HERE'. Email will not be sent.");
      }
    }
    
    onFormSubmit(); 
    onOpenChange(false); 
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Seus Dados</DialogTitle>
          <DialogDescription>
            Por favor, preencha seus dados para iniciar a avaliação. Nome e e-mail são obrigatórios.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome Completo <span className="text-destructive">*</span></FormLabel>
                  <FormControl>
                    <Input placeholder="Seu nome completo" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>E-mail <span className="text-destructive">*</span></FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="seu@email.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Empresa</FormLabel>
                  <FormControl>
                    <Input placeholder="Nome da sua empresa (opcional)" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="position"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cargo</FormLabel>
                  <FormControl>
                    <Input placeholder="Seu cargo na empresa (opcional)" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="whatsapp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Whatsapp</FormLabel>
                  <FormControl>
                    <Input type="tel" placeholder="+55 (XX) XXXXX-XXXX (opcional)" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" size="lg">Salvar e Continuar</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

