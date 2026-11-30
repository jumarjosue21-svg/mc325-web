## 1. Rótulas en arcos

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\Large, scale=0.95]

  \def\R{5}
  \def\thO{20}
  \def\thC{84}
  \def\thB{160}
  \colorlet{gr}{green!50!black}


  \draw[dotted, thick, gray!70!black] (-5.1,0) -- (5.9,0);
  \draw[dotted, thick, gray!70!black] (0,0) -- (160.1:6.07);
  \draw[dotted, thick, gray!70!black] (0,0) -- (\thO:5.9);
  \draw[dotted, thick, gray!70!black] (0,0) -- (84.24:6.53);
  \draw[dotted, thick, gray!70!black] (0,0) -- (127:5);
  \draw[dotted, thick, gray!70!black] (0,0) -- (52:5);

  \draw[gr, thick] plot[smooth] coordinates {(160:5.45)(155:5.75)(150:6.05)(145:6.3)(140:6.55)(135:6.7)(130:6.75)(125:6.65)(120:6.45)(115:6.25)(110:6.05)(105:5.95)(100:5.9)(95:5.95)(90:6.1)(85:6.35)};

  \draw[gr, thick] (160:5.15) -- (160:5.45);
  \draw[gr, thick] (85:5.15) -- (85:6.35);

  \foreach \a/\rad in {160/5.45,155/5.75,150/6.05,145/6.30,140/6.55,135/6.70,130/6.75,125/6.65,120/6.45,115/6.25,110/6.05,105/5.95,100/5.90,95/5.95,90/6.10,85/6.35}{
    \draw[gr, ->, thick] (\a:\rad) -- (\a:5.17);
  }

  \node[gr!40!black] at (118:7.0) {$q$};

  \draw[black, line width=9pt, line cap=butt] (\thO:\R) arc (\thO:180:\R);
  \draw[magenta!60, line width=7pt, line cap=butt] (\thO:\R) arc (\thO:180:\R);
  \draw[dotted, thick, black] (\thO:\R) arc (\thO:180:\R);

  \draw[blue, thick, fill=white] (127:\R) circle (0.17);
  \fill[blue] (127:\R) circle (1.4pt);
  \node at (-2.0,3.45) {R\'otula};

  \draw[blue, thick, fill=white] (84.24:\R) circle (0.17);
  \fill[blue] (84.24:\R) circle (1.4pt);
  \node at (-0.3,4.3) {R\'otula};

  \draw[blue, thick, fill=white] (52:\R) circle (0.17);
  \fill[blue] (52:\R) circle (1.4pt);
  \node at (4.2,4.3) {R\'otula};

  \fill[yellow!30] (-5.45,0) rectangle (-4.55,-0.2);
  \draw[thick] (-5.45,0) -- (-4.55,0);
  \foreach \x in {-5.4,-5.25,-5.1,-4.95,-4.8,-4.65}{
    \draw[yellow!60!orange, thin] (\x,0) -- ++(-0.1,-0.2);
  }
  \node at (-4.3,0.6) {$M$};
  \draw[red, ->, thick] (-5,-1.05) -- (-5,-0.25);
  \node at (-4.52,-0.83) {$A_x$};
  \draw[red, ->, thick] (-5.1,-0.3) -- (-5.8,-0.3);
  \node at (-6.01,-0.53) {$A_y$};
  \node at (-5.45,0.5) {$A$};

  \begin{scope}[shift={(\thO:\R)}, rotate=\thO]
    \fill[yellow!30] (-0.45,0) rectangle (0.45,-0.2);
    \draw[thick] (-0.45,0) -- (0.45,0);
    \foreach \x in {-0.4,-0.25,-0.1,0.05,0.2,0.35}{
      \draw[yellow!60!orange, thin] (\x,0) -- ++(-0.1,-0.2);
    }
  \end{scope}

  \begin{scope}[shift={(\thO:\R)}]
    \draw[red, ->, thick] (0.32,0.06) arc (0:200:0.4);
    \draw[red, ->, thick] (-9.3,-1.79) arc (0:200:0.4);
    \node at (0.55,0.58) {$M$};
    \draw[red, ->, thick] (-0.09,-0.38) -- ++(-0.8,0);
    \node at (-0.93,-0.71) {$D_x$};
    \draw[red, ->, thick] (0.03,-1.28) -- ++(0,0.85);
    \node at (0.59,-1.03) {$D_y$};
    \node at (-0.93,0.05) {$D$};
  \end{scope}

  \begin{scope}[shift={(68:\R)}]
    \fill[blue] (0,0) circle (1.5pt);
    \draw[blue, ->, thick] (0,0) -- ++(-65:1.0);
    \node[blue] at (-0.4,-0.9) {$P$};
  \end{scope}

  \fill[blue] (36:\R) circle (1.5pt);
  \begin{scope}[shift={(3.9,2.9)}]
    \draw[blue, <-, thick] (135:0.6) arc (135:-70:0.6);
  \end{scope}
  \node[blue] at (4.59,3.67) {$P$};

  \draw[gr, ->, thick] (1.1,0) arc (0:\thO:1.1);
  \node[gr!40!black] at (1.55,0.3) {$\Theta_o$};

  \draw[gr, ->, thick] (0.9,0) arc (0:\thC:0.9);
  \node[gr!40!black] at (0.95,0.85) {$\Theta_1$};

  \draw[gr, ->, thick] (0.6,0) arc (0:\thB:0.6);
  \node[gr!40!black] at (-0.55,0.75) {$\Theta_2$};

  \node at (-2.6,0.25) {$R$};
  \node at (153:4.55) {$B$};
  \node[xshift=8pt, yshift=2pt] at (\thC:5.45) {$C$};

\end{tikzpicture}
</script>

Figura 1: Diagrama de carga libre de arco con carga gravitacional distribuida.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\Large, scale=0.95]
  \def\R{5}
  \def\thO{20}
  \def\thC{84}
  \def\thB{160}
  \colorlet{gr}{green!50!black}

  \draw[dotted, thick, gray!70!black] (-5.1,0) -- (5.9,0);
  \draw[dotted, thick, gray!70!black] (0,0) -- (160.1:6.07);
  \draw[dotted, thick, gray!70!black] (0,0) -- (\thO:5.9);
  \draw[dotted, thick, gray!70!black] (0,0) -- (84.24:6.53);
  \draw[dotted, thick, gray!70!black] (0,0) -- (112:5);
  \draw[gr, thick] plot[smooth] coordinates {(160:5.45)(155:5.75)(150:6.05)(145:6.3)(140:6.55)(135:6.7)(130:6.75)(125:6.65)(120:6.45)(115:6.25)(110:6.05)(105:5.95)(100:5.9)(95:5.95)(90:6.1)(85:6.35)};
  \draw[gr, thick] (160:5.15) -- (160:5.45);
  \draw[gr, thick] (85:5.15) -- (85:6.35);
  \foreach \a/\rad in {160/5.45,155/5.75,150/6.05,145/6.30,140/6.55,135/6.70,130/6.75,125/6.65,120/6.45,115/6.25,110/6.05,105/5.95,100/5.90,95/5.95,90/6.10,85/6.35}{
    \draw[gr, ->, thick] (\a:\rad) -- (\a:5.17);
  }
  \node[gr!40!black] at (118:7.0) {$q$};
  \draw[black, line width=9pt, line cap=butt] (\thO:\R) arc (\thO:180:\R);
  \draw[magenta!60, line width=7pt, line cap=butt] (\thO:\R) arc (\thO:180:\R);
  \draw[dotted, thick, black] (\thO:\R) arc (\thO:180:\R);
  \draw[blue, thick, fill=white] (112:\R) circle (0.17);
  \fill[blue] (112:\R) circle (1.4pt);
  \node at (-1.6,3.9) {R\'otula};
  \fill[yellow!30] (-5.45,0) rectangle (-4.55,-0.2);
  \draw[thick] (-5.45,0) -- (-4.55,0);
  \foreach \x in {-5.4,-5.25,-5.1,-4.95,-4.8,-4.65}{
    \draw[yellow!60!orange, thin] (\x,0) -- ++(-0.1,-0.2);
  }
  \node at (-4.21,0.41) {$M$};
  \draw[red, ->, thick] (-5,-1.05) -- (-5,-0.25);
  \node at (-4.52,-0.83) {$A_x$};
  \draw[red, ->, thick] (-5.1,-0.3) -- (-5.8,-0.3);
  \node at (-6.01,-0.53) {$A_y$};
  \node at (-5.79,0.05) {$A$};
  \begin{scope}[shift={(\thO:\R)}]
    \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
    \foreach \dx in {-0.2,0,0.2}{
      \draw[thick, fill=white] (\dx,-0.6) circle (0.1);
    }
    \draw[thick] (-0.5,-0.72) -- ++(1,0);
    \fill[yellow!30] (-0.5,-0.72) rectangle ++(1,-0.15);
    \draw[red, ->, thick] (0,-1.8) -- ++(0,0.95);
    \node at (0.45,-1.38) {$B_y$};
    \node at (0.51,-0.17) {$D$};
  \end{scope}
  \begin{scope}[shift={(68:\R)}]
    \fill[blue] (0,0) circle (1.5pt);
    \draw[blue, ->, thick] (0,0) -- ++(-65:1.0);
    \node[blue] at (-0.4,-0.9) {$P$};
  \end{scope}
  \fill[blue] (36:\R) circle (1.5pt);
  \begin{scope}[shift={(3.9,2.9)}]
    \draw[blue, <-, thick] (135:0.6) arc (135:-70:0.6);
  \end{scope}
  \begin{scope}[shift={(-5.02cm,-0.11cm)}]
    \draw[blue, <-, thick] (135:0.6) arc (135:-70:0.6);
  \end{scope}
  \node[blue] at (4.59,3.67) {$P$};
  \draw[gr, ->, thick] (1.1,0) arc (0:\thO:1.1);
  \node[gr!40!black] at (1.55,0.3) {$\Theta_o$};
  \draw[gr, ->, thick] (0.9,0) arc (0:\thC:0.9);
  \node[gr!40!black] at (0.95,0.85) {$\Theta_1$};
  \draw[gr, ->, thick] (0.6,0) arc (0:\thB:0.6);
  \node[gr!40!black] at (-0.55,0.75) {$\Theta_2$};
  \node at (-2.6,0.25) {$R$};
  \node at (153:4.55) {$B$};
  \node[xshift=8pt, yshift=2pt] at (\thC:5.45) {$C$};
\end{tikzpicture}
</script>

Figura 2: Diagrama de carga libre de arco con carga gravitacional distribuida.


## 2. Arcos Isostáticos

Un arco isostático es una estructura en la que el número de reacciones puede ser calculada a partir de las ecuaciones de equilibrio disponibles según se trata de un problema bidimensional o tridimensional. Es decir, se cumple la siguiente ecuación:

$$
N^\circ r = N^\circ ee
$$

Donde, N°r es el número de reacciones presentes en el arco y N°ee es el número de ecuaciones de equilibrio estático, que en el caso de problemas bidimensionales se cumple N°ee = 3, mientras que en el caso de problemas tridimensionales es N°ee = 6.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\Large, scale=0.95]

  \def\R{5}
  \def\thO{20}
  \def\thC{84}
  \def\thB{160}
  \colorlet{gr}{green!50!black}

  \draw[dotted, thick, gray!70!black] (-5.1,0) -- (5.9,0);
  \draw[dotted, thick, gray!70!black] (0,0) -- (160.1:6.07);
  \draw[dotted, thick, gray!70!black] (0,0) -- (\thO:5.9);
  \draw[dotted, thick, gray!70!black] (0,0) -- (84.24:6.53);

  \draw[gr, thick] plot[smooth] coordinates {(160:5.45)(155:5.75)(150:6.05)(145:6.3)(140:6.55)(135:6.7)(130:6.75)(125:6.65)(120:6.45)(115:6.25)(110:6.05)(105:5.95)(100:5.9)(95:5.95)(90:6.1)(85:6.35)};

  \draw[gr, thick] (160:5.15) -- (160:5.45);
  \draw[gr, thick] (85:5.15) -- (85:6.35);

  \foreach \a/\rad in {160/5.45,155/5.75,150/6.05,145/6.30,140/6.55,135/6.70,130/6.75,125/6.65,120/6.45,115/6.25,110/6.05,105/5.95,100/5.90,95/5.95,90/6.10,85/6.35}{
    \draw[gr, ->, thick] (\a:\rad) -- (\a:5.17);
  }

  \node[gr!40!black] at (118:7.0) {$q$};

  \draw[black, line width=9pt, line cap=butt] (\thO:\R) arc (\thO:180:\R);
  \draw[magenta!60, line width=7pt, line cap=butt] (\thO:\R) arc (\thO:180:\R);
  \draw[dotted, thick, black] (\thO:\R) arc (\thO:180:\R);

  \draw[thick, fill=white] (-5,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
  \draw[thick] (-5.5,-0.5) -- (-4.5,-0.5);

  \foreach \x in {-5.45,-5.25,...,-4.55}{
    \draw[yellow!60!orange, thin] (\x,-0.5) -- ++(-0.1,-0.15);
  }

  \fill[yellow!30] (-5.5,-0.5) rectangle (-4.5,-0.65);

  \node[text=black] at (-6,-0.71) {$A_x$};
  \draw[red, ->, thick] (-5,-1.1) -- (-5,-0.55);
  \node at (-4.54,-1.16) {$A_y$};
  \draw[red, ->, thick] (-5.12,-0.57) -- (-5.78,-0.57);

  \begin{scope}[shift={(\thO:\R)}]
    \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
    \foreach \dx in {-0.2,0,0.2}{
      \draw[thick, fill=white] (\dx,-0.6) circle (0.1);
    }
    \draw[thick] (-0.5,-0.72) -- ++(1,0);
    \fill[yellow!30] (-0.5,-0.72) rectangle ++(1,-0.15);
    \draw[red, ->, thick] (0,-1.8) -- ++(0,0.95);
    \node at (0.45,-1.38) {$B_y$};
    \node at (0.51,-0.17) {$D$};
  \end{scope}

  \begin{scope}[shift={(68:\R)}]
    \fill[blue] (0,0) circle (1.5pt);
    \draw[blue, ->, thick] (0,0) -- ++(-65:1.0);
    \node[blue] at (-0.4,-0.9) {$P$};
  \end{scope}

  \fill[blue] (36:\R) circle (1.5pt);
  \begin{scope}[shift={(3.9,2.9)}]
    \draw[blue, <-, thick] (135:0.6) arc (135:-70:0.6);
  \end{scope}
  \node[blue] at (4.59,3.67) {$P$};

  \draw[gr, ->, thick] (1.1,0) arc (0:\thO:1.1);
  \node[gr!40!black] at (1.55,0.3) {$\Theta_o$};

  \draw[gr, ->, thick] (0.9,0) arc (0:\thC:0.9);
  \node[gr!40!black] at (0.95,0.85) {$\Theta_1$};

  \draw[gr, ->, thick] (0.6,0) arc (0:\thB:0.6);
  \node[gr!40!black] at (-0.55,0.75) {$\Theta_2$};

  \node at (-2.6,0.25) {$R$};
  \node at (-5.45,0.15) {$A$};
  \node at (153:4.55) {$B$};
  \node[xshift=8pt, yshift=2pt] at (\thC:5.45) {$C$};

\end{tikzpicture}
</script>


En el caso que un arco presente rótulas, se sabe que estas generan ecuaciones adicionales de equilibrio independientes de las generadas por las ecuaciones de equilibrio globales, en ese caso, la isostaticidad de una estructura se verifica a partir de la siguiente ecuación:

$$
N^\circ r = N^\circ ee + N^\circ rot
$$



## 3. Arcos hiperestáticos

Un arco hiperestático es aquel en el que las reacciones existentes por las condiciones de apoyo superan al número de ecuaciones estáticas ya sean problemas bidimensionales o tridimensionales.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\Large, scale=0.95]

  \def\R{5}
  \def\thO{20}
  \def\thC{84}
  \def\thB{160}
  \colorlet{gr}{green!50!black}

  \draw[dotted, thick, gray!70!black] (-5.1,0) -- (5.9,0);
  \draw[dotted, thick, gray!70!black] (0,0) -- (160.1:6.07);
  \draw[dotted, thick, gray!70!black] (0,0) -- (\thO:5.9);
  \draw[dotted, thick, gray!70!black] (0,0) -- (84.24:6.53);

  \draw[gr, thick] plot[smooth] coordinates {(160:5.45)(155:5.75)(150:6.05)(145:6.3)(140:6.55)(135:6.7)(130:6.75)(125:6.65)(120:6.45)(115:6.25)(110:6.05)(105:5.95)(100:5.9)(95:5.95)(90:6.1)(85:6.35)};

  \draw[gr, thick] (160:5.15) -- (160:5.45);
  \draw[gr, thick] (85:5.15) -- (85:6.35);

  \foreach \a/\rad in {160/5.45,155/5.75,150/6.05,145/6.30,140/6.55,135/6.70,130/6.75,125/6.65,120/6.45,115/6.25,110/6.05,105/5.95,100/5.90,95/5.95,90/6.10,85/6.35}{
    \draw[gr, ->, thick] (\a:\rad) -- (\a:5.17);
  }

  \node[gr!40!black] at (118:7.0) {$q$};

  \draw[black, line width=9pt, line cap=butt] (\thO:\R) arc (\thO:180:\R);
  \draw[magenta!60, line width=7pt, line cap=butt] (\thO:\R) arc (\thO:180:\R);
  \draw[dotted, thick, black] (\thO:\R) arc (\thO:180:\R);

  \draw[thick, fill=white] (-5,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
  \draw[thick] (-5.5,-0.5) -- (-4.5,-0.5);

  \foreach \x in {-5.45,-5.25,...,-4.55}{
    \draw[yellow!60!orange, thin] (\x,-0.5) -- ++(-0.1,-0.15);
  }

  \fill[yellow!30] (-5.5,-0.5) rectangle (-4.5,-0.65);

  \node[text=black] at (-6,-0.71) {$A_x$};
  \draw[red, ->, thick] (-5,-1.1) -- (-5,-0.55);
  \node at (-4.54,-1.16) {$A_y$};
  \draw[red, ->, thick] (-5.12,-0.57) -- (-5.78,-0.57);

  \begin{scope}[shift={(\thO:\R)}]
    \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
    \foreach \dx in {-0.2,0,0.2}{
      \draw[thick, fill=white] (\dx,-0.6) circle (0.1);
    }
    \draw[thick] (-0.5,-0.72) -- ++(1,0);
    \fill[yellow!30] (-0.5,-0.72) rectangle ++(1,-0.15);
    \draw[red, ->, thick] (0,-1.8) -- ++(0,0.95);
    \node at (0.45,-1.38) {$B_y$};
    \node at (0.51,-0.17) {$D$};
  \end{scope}

  \begin{scope}[shift={(68:\R)}]
    \fill[blue] (0,0) circle (1.5pt);
    \draw[blue, ->, thick] (0,0) -- ++(-65:1.0);
    \node[blue] at (-0.4,-0.9) {$P$};
  \end{scope}

  \fill[blue] (36:\R) circle (1.5pt);

  \begin{scope}[shift={(3.9,2.9)}]
    \draw[blue, <-, thick] (135:0.6) arc (135:-70:0.6);
  \end{scope}

  \begin{scope}[shift={(-144pt,2pt)}]
    \draw[blue, <-, thick] (135:0.6) arc (135:-70:0.6);
  \end{scope}

  \node[blue] at (4.59,3.67) {$P$};
  \node[blue] at (-4.21,0.41) {M};

  \draw[gr, ->, thick] (1.1,0) arc (0:\thO:1.1);
  \node[gr!40!black] at (1.55,0.3) {$\Theta_o$};

  \draw[gr, ->, thick] (0.9,0) arc (0:\thC:0.9);
  \node[gr!40!black] at (0.95,0.85) {$\Theta_1$};

  \draw[gr, ->, thick] (0.6,0) arc (0:\thB:0.6);
  \node[gr!40!black] at (-0.55,0.75) {$\Theta_2$};

  \node at (-2.6,0.25) {$R$};
  \node at (-5.45,0.15) {$A$};
  \node at (153:4.55) {$B$};
  \node[xshift=8pt, yshift=2pt] at (\thC:5.45) {$C$};

\end{tikzpicture}
</script>

Figura 3: Diagrama de carga libre de arco con carga gravitacional distribuida.

En términos de ecuaciones esta relación se puede escribir de la siguiente forma:

$$
N^\circ r > N^\circ ee
$$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth, font=\itshape\Large, scale=0.95]

  \def\R{5}
  \def\thO{20}
  \def\thC{84}
  \def\thB{160}
  \colorlet{gr}{green!50!black}

  \draw[dotted, thick, gray!70!black] (-5.1,0) -- (5.9,0);
  \draw[dotted, thick, gray!70!black] (0,0) -- (160.1:6.07);
  \draw[dotted, thick, gray!70!black] (0,0) -- (\thO:5.9);
  \draw[dotted, thick, gray!70!black] (0,0) -- (84.24:6.53);

  \draw[gr, thick] plot[smooth] coordinates {
    (160:5.45)(155:5.75)(150:6.05)(145:6.3)
    (140:6.55)(135:6.7)(130:6.75)(125:6.65)
    (120:6.45)(115:6.25)(110:6.05)(105:5.95)
    (100:5.9)(95:5.95)(90:6.1)(85:6.35)
  };

  \draw[gr, thick] (160:5.15) -- (160:5.45);
  \draw[gr, thick] (85:5.15) -- (85:6.35);

  \foreach \a/\rad in {
    160/5.45,155/5.75,150/6.05,145/6.30,
    140/6.55,135/6.70,130/6.75,125/6.65,
    120/6.45,115/6.25,110/6.05,105/5.95,
    100/5.90,95/5.95,90/6.10,85/6.35
  }{
    \draw[gr, ->, thick] (\a:\rad) -- (\a:5.17);
  }

  \node[gr!40!black] at (118:7.0) {$q$};

  \draw[black, line width=9pt, line cap=butt] (\thO:\R) arc (\thO:180:\R);
  \draw[magenta!60, line width=7pt, line cap=butt] (\thO:\R) arc (\thO:180:\R);
  \draw[dotted, thick, black] (\thO:\R) arc (\thO:180:\R);

  \draw[thick, fill=white] (-5,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
  \draw[thick] (-5.5,-0.5) -- (-4.5,-0.5);

  \foreach \x in {-5.45,-5.25,...,-4.55}{
    \draw[yellow!60!orange, thin] (\x,-0.5) -- ++(-0.1,-0.15);
  }

  \fill[yellow!30] (-5.5,-0.5) rectangle (-4.5,-0.65);

  \node[text=black] at (-6,-0.71) {$A_x$};
  \draw[red, ->, thick] (-5,-1.1) -- (-5,-0.55);
  \node at (-4.54,-1.16) {$A_y$};
  \draw[red, ->, thick] (-5.12,-0.57) -- (-5.78,-0.57);

  \begin{scope}[shift={(\thO:\R)}]
    \draw[thick, fill=white] (0,0) -- ++(-0.3,-0.5) -- ++(0.6,0) -- cycle;
    \foreach \dx in {-0.2,0,0.2}{
      \draw[thick, fill=white] (\dx,-0.6) circle (0.1);
    }
    \draw[thick] (-0.5,-0.72) -- ++(1,0);
    \fill[yellow!30] (-0.5,-0.72) rectangle ++(1,-0.15);
    \draw[red, ->, thick] (0,-1.8) -- ++(0,0.95);
    \node at (0.45,-1.38) {$B_y$};
    \node at (-0.65,0.05) {$D$};
  \end{scope}

  \begin{scope}[shift={(68:\R)}]
    \fill[blue] (0,0) circle (1.5pt);
    \draw[blue, ->, thick] (0,0) -- ++(-65:1.0);
    \node[blue] at (-0.4,-0.9) {$P$};
  \end{scope}

  \fill[blue] (36:\R) circle (1.5pt);

  \begin{scope}[shift={(3.9,2.9)}]
    \draw[blue, <-, thick] (135:0.6) arc (135:-70:0.6);
  \end{scope}

  \begin{scope}[shift={(-144pt,-1pt)}]
    \draw[<-, thick, red] (135:0.6) arc (135:-70:0.6);
  \end{scope}

  \begin{scope}[shift={(132pt,50pt)}]
    \draw[red, <-, thick] (135:0.6) arc (135:-70:0.6);
  \end{scope}

  \node[blue] at (4.59,3.67) {$P$};
  \node[red] at (-4.21,0.41) {M};
  \node[red] at (5.44,2.43) {M};

  \draw[gr, ->, thick] (1.1,0) arc (0:\thO:1.1);
  \node[gr!40!black] at (1.55,0.3) {$\Theta_o$};

  \draw[gr, ->, thick] (0.9,0) arc (0:\thC:0.9);
  \node[gr!40!black] at (0.95,0.85) {$\Theta_1$};

  \draw[gr, ->, thick] (0.6,0) arc (0:\thB:0.6);
  \node[gr!40!black] at (-0.55,0.75) {$\Theta_2$};

  \node at (-2.6,0.25) {$R$};
  \node at (-5.45,0.15) {$A$};
  \node at (153:4.55) {$B$};
  \node[xshift=8pt, yshift=2pt] at (\thC:5.45) {$C$};

\end{tikzpicture}
</script>


Figura 4: Diagrama de carga libre de arco con carga gravitacional distribuida.