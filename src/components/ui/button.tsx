import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  `
  relative inline-flex items-center justify-center gap-2
  overflow-hidden rounded-xl
  whitespace-nowrap

  font-semibold text-sm
  tracking-wide

  transition-all duration-300 ease-[cubic-bezier(.4,0,.2,1)]

  backdrop-blur-xl

  border border-white/10

  shadow-lg
  hover:shadow-2xl

  hover:-translate-y-[2px]
  active:translate-y-0
  active:scale-[0.98]

  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-[#2DA6D9]/50
  focus-visible:ring-offset-2
  focus-visible:ring-offset-background

  disabled:pointer-events-none
  disabled:opacity-50

  [&_svg]:pointer-events-none
  [&_svg]:size-4
  [&_svg]:shrink-0

  before:absolute
  before:inset-0
  before:z-0
  before:bg-gradient-to-r
  before:from-transparent
  before:via-white/25
  before:to-transparent
  before:-translate-x-[200%]
  before:transition-transform
  before:duration-1000

  hover:before:translate-x-[200%]

  after:absolute
  after:inset-0
  after:rounded-[inherit]
  after:bg-white/5
  after:opacity-0
  after:transition-opacity
  after:duration-300

  hover:after:opacity-100
`,
  {
    variants: {
      variant: {
        default: `
bg-gradient-to-br
from-[#45C0B2]
via-[#2DA6D9]
to-[#8C5FD3]

text-white

border border-white/20

shadow-lg
shadow-cyan-500/20

hover:shadow-cyan-400/40

hover:brightness-110
hover:saturate-125

active:brightness-95
`,

        destructive: `
          bg-gradient-to-r from-red-500 to-rose-500
          text-white
          border border-red-400/30
          shadow-red-500/25
          hover:from-red-600 hover:to-rose-600
          hover:shadow-red-500/40
          hover:-translate-y-0.5
          active:translate-y-0
        `,

        outline: `
bg-white/8
backdrop-blur-xl

text-[#2DA6D9]

border border-white/20

hover:bg-white/15
hover:border-[#2DA6D9]/40

hover:text-[#2595C4]

shadow-lg
shadow-cyan-500/5

hover:shadow-cyan-500/20
`,

        secondary: `
          bg-[#45C0B2]/10
          text-[#45C0B2]
          border border-[#45C0B2]/20
          shadow-[#45C0B2]/10
          hover:bg-[#45C0B2]/20
          hover:text-[#3AADA0]
          hover:shadow-[#45C0B2]/20
          hover:-translate-y-0.5
          active:translate-y-0
          dark:bg-[#45C0B2]/15
          dark:text-[#45C0B2]
          dark:hover:bg-[#45C0B2]/25
        `,

        ghost: `
          bg-transparent
          text-[#4F8FD8]
          border border-transparent
          hover:bg-[#4F8FD8]/10
          hover:text-[#2DA6D9]
          active:bg-[#4F8FD8]/20
          dark:text-[#4F8FD8]
          dark:hover:bg-[#4F8FD8]/15
          dark:hover:text-[#2DA6D9]
        `,

        link: `
          bg-transparent
          text-[#8C5FD3]
          border-transparent
          shadow-none
          underline-offset-4
          hover:underline
          hover:text-[#7B4FC2]
          dark:text-[#D97AD9]
          dark:hover:text-[#C86AC8]
        `,
      },

      size: {
        default: "h-11 px-6 py-2.5",
        sm: "h-9 px-4 py-2 text-xs",
        lg: "h-14 px-10 py-3.5 text-base",
        icon: "h-11 w-11",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };