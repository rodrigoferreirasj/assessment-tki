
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
import { useUser } from "@/contexts/UserContext";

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
      .regex(/^(?:\+[\d\s.-]+)?(?:\(?\d{2}\)?\s?)?\d{4,5}[-.\s]?\d{4}$/, { message: "Formato de Whatsapp inválido, se informado."})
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

  const handleWhatsAppChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    // Don't format if it's an international number
    if (value.startsWith('+')) {
      form.setValue('whatsapp', value);
      return;
    }

    // Apply Brazilian phone mask
    value = value.replace(/\D/g, ''); // Remove all non-digits
    if (value.length > 11) {
        value = value.substring(0, 11);
    }
    
    if (value.length > 2) {
      value = `(${value.substring(0, 2)}) ${value.substring(2)}`;
    }
    if (value.length > 9) {
      // Handles (XX) XXXXX-XXXX or (XX) XXXX-XXXX
      const nonDigitPart = value.substring(0, 5);
      const firstPart = value.substring(5, value.length);
      const hyphenIndex = value.length === 11 ? 10 : 9; // 9 for 8-digit, 10 for 9-digit
      
      if (firstPart.length > 4) {
         value = `${nonDigitPart} ${firstPart.substring(0, firstPart.length - 4)}-${firstPart.substring(firstPart.length-4)}`;
      }
    }
    
    form.setValue('whatsapp', value);
  };


  function onSubmit(data: UserDataFormValues) {
    // Ensure optional fields that are empty strings become 'N/A' or similar for context/display
    const formattedData = {
        fullName: data.fullName,
        email: data.email,
        company: data.company || "", // Pass empty string to context, will be handled in email
        position: data.position || "",
        whatsapp: data.whatsapp || "",
    };
    setUserData(formattedData);
    
    // EmailJS logic is now moved to the results page.
    console.log("User data saved to context. Navigating to assessment.");
    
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
                    <Input placeholder="Sua empresa (opcional)" {...field} />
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
                    <Input placeholder="Seu cargo (opcional)" {...field} />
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
                    <Input 
                      type="tel" 
                      placeholder="(XX) XXXXX-XXXX (opcional)" 
                      {...field} 
                      onChange={handleWhatsAppChange}
                    />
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
