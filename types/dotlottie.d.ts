declare namespace JSX {
  interface IntrinsicElements {
    'dotlottie-wc': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        src?: string;
        autoplay?: boolean;
        loop?: boolean;
        mode?: string;
        speed?: number;
        direction?: number;
        'background-color'?: string;
        'play-on-hover'?: boolean;
        'count'?: number;
        'segment'?: string;
      },
      HTMLElement
    >;
  }
}
