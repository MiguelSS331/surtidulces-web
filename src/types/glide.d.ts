declare module "@glidejs/glide" {
  export type GlideBreakpoint = {
    perView?: number;
    gap?: number;
    focusAt?: number | string;
  };

  export type GlideOptions = {
    type?: "slider" | "carousel";
    startAt?: number;
    perView?: number;
    focusAt?: number | string;
    gap?: number;
    autoplay?: number | false;
    hoverpause?: boolean;
    keyboard?: boolean;
    animationDuration?: number;
    animationTimingFunc?: string;
    rewind?: boolean;
    breakpoints?: Record<number, GlideBreakpoint>;
  };

  export default class Glide {
    constructor(selector: string | HTMLElement, options?: GlideOptions);
    mount(): this;
    destroy(): void;
    play(): void;
    pause(): void;
    go(pattern: string): void;
    on(event: string, handler: () => void): this;
  }
}
