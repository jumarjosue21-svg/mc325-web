## Enunciado

Sobre el eje mostrado en la figura actúan las fuerzas de reacción de los cojinetes $R_1$ y $R_2$. El eje rota a una velocidad de 950 rpm y soporta una fuerza de flexión de 8 kip. El material del eje es acero 1095 laminado en caliente. Se solicita determinar el diámetro $d$, considerando un factor de diseño nd=1.6n y una vida útil de 10 horas de operación. Las superficies del eje están acabadas mediante maquinado.

<script type="text/tikz">
\begin{tikzpicture}[x=.52cm,y=.52cm,>=stealth,font=\small,line join=round]
\definecolor{ink}{HTML}{355873}
\definecolor{steel}{HTML}{B8C8D4}
\shade[top color=steel,bottom color=steel,middle color=white,draw=ink] (-.7,-.48)--(9.8,-.48) to[out=0,in=-90] (10,-.62)--(10,-.67)--(19,-.67)--(19,-.62) to[out=90,in=180] (19.25,-.48)--(20.7,-.48)--(20.7,.48)--(19.25,.48) to[out=180,in=-90] (19,.62)--(19,.67)--(10,.67)--(10,.62) to[out=-90,in=0] (9.8,.48)--(-.7,.48)--cycle;
\draw[ink,dash pattern=on 6pt off 2pt on 1pt off 2pt] (-1,0)--(21,0);
\foreach \x in {0,20}{\draw[ink] (\x-.7,-.48) rectangle (\x+.7,.48);\draw[ink] (\x-.7,-.48)--(\x+.7,.48) (\x-.7,.48)--(\x+.7,-.48);}
\foreach \x in {0,10,15,20}{\draw[ink,thin] (\x,.85)--(\x,3.3);}
\draw[ink,<->] (0,3)--(10,3) node[midway,fill=white]{10 pulg};
\draw[ink,<->] (10,3)--(15,3) node[midway,fill=white]{5 pulg};
\draw[ink,<->] (15,3)--(20,3) node[midway,fill=white]{5 pulg};
\draw[ink,very thick,->] (15,4.25)--(15,.12);\node[ink,above] at (15,4.25){$F=8\,\mathrm{kip}$};
\draw[ink,very thick,->] (0,-3.5)--(0,-.48);\node[ink,right] at (0,-2.7){$R_1$};
\draw[ink,very thick,->] (20,-3.5)--(20,-.48);\node[ink,right] at (20,-2.7){$R_2$};
\draw[ink,->] (8,-2.3)--(9.8,-.48);\node[ink,below] at (8,-2.3){$d/10$ R.};
\draw[ink,->] (22,2.4)--(19.15,.52);\node[ink,right] at (22,2.4){$d/5$ R.};
\draw[ink,->] (-1.5,1.8)--(-1.5,.48);\draw[ink,->] (-1.5,-1.8)--(-1.5,-.48);\draw[ink] (-1.8,.48)--(-.8,.48) (-1.8,-.48)--(-.8,-.48);\node[ink,below] at (-1.5,-1.8){$d$};
\draw[ink,->] (22.7,1.4)--(22.7,.48);\draw[ink,->] (22.7,-1.4)--(22.7,-.48);\draw[ink] (20.9,.48)--(23,.48) (20.9,-.48)--(23,-.48);\node[ink,below] at (22.7,-1.4){$d$};
\draw[ink,->] (17.2,1.8)--(17.2,.67);\draw[ink,->] (17.2,-1.8)--(17.2,-.67);\node[ink,left] at (17.2,-1.8){$1.4d$};
\draw[ink,thin] (19,-.9)--(19,-4.2) (20,-3.6)--(20,-4.2);
\draw[ink,->] (16.5,-4)--(19,-4);\draw[ink,->] (21.8,-4)--(20,-4);\node[ink,below] at (17.2,-4){1 pulg};
\end{tikzpicture}
</script>

*Figura 1. Eje escalonado y cargas aplicadas.*

## Solución

### 1. Datos y propiedades

De la tabla de aceros de los apuntes, AISI 1095 HR: $S_{ut}=830\ \text{MPa}=120.38\ \text{ksi}$, $S_y=460\ \text{MPa}=66.72\ \text{ksi}$, $H_B=248$.

Se interpreta la expresión «nd=1.6n» del enunciado como $n_d=1.6$. Se supone carga fija en el espacio, flexión rotativa completamente invertida, temperatura ordinaria, confiabilidad de referencia y ausencia de otros efectos especificados.

$$N=950(60)(10)=570000\ \text{ciclos}$$

### 2. Equilibrio y momentos

$$R_1+R_2=8,\qquad R_2(20)=8(15)$$

$$R_1=2\ \text{kip},\qquad R_2=6\ \text{kip}$$

$$M(x)=\begin{cases}2x,&0\le x\le15\\6(20-x),&15\le x\le20\end{cases}$$

| Sección | Diámetro | Momento (kip·pulg) |
|---|---|---:|
| Hombro izquierdo, $x=10$ | $d$ | 20 |
| Bajo la carga, $x=15$ | $1.4d$ | 30 |
| Hombro derecho, $x=19$ | $d$ | 6 |

<script type="text/tikz">
\begin{tikzpicture}[x=.5cm,y=.11cm,>=stealth,font=\small]
\definecolor{ink}{HTML}{355873}
\draw[->] (0,0)--(21,0) node[right]{$x$ (pulg)};\draw[->] (0,0)--(0,37) node[above]{$M$ (kip$\cdot$pulg)};
\fill[blue!12] (0,0)--(15,30)--(20,0)--cycle;
\draw[ink,thick] (0,0)--(15,30)--(20,0);
\foreach \x/\m in {10/20,15/30,19/6}{\draw[dashed,gray] (\x,0)--(\x,\m);\fill[ink] (\x,\m) circle (2pt);\node[above] at (\x,\m){\m};\node[below] at (\x,0){\x};}
\node[below] at (0,0){0};\node[below] at (20,0){20};
\end{tikzpicture}
</script>

### 3. Resistencia a la fatiga

$$S_e'=0.5S_{ut}=60.19\ \text{ksi}$$

Para acabado maquinado (no confundir con la condición de suministro laminado en caliente):

$$k_a=2.70S_{ut}^{-0.265}=0.75860$$

$$k_b=\begin{cases}0.879D_s^{-0.107},&0.11\le D_s\le2\\0.91D_s^{-0.157},&2<D_s\le10\end{cases}$$

Aquí $D_s$ es el diámetro local en pulgadas. Se adopta $k_c=k_d=k_e=k_f=1$ para los demás factores de Marin. El factor de concentración $K_f$ (mayúscula) se calcula aparte.

$$S_e(D_s)=k_ak_bS_e'$$

Para obtener $f$, se utiliza la relación de la probeta pulida:

$$\sigma_f'=S_{ut}+50=170.38\ \text{ksi}$$

$$b_0=\frac{\log_{10}(S_e'/\sigma_f')}{\log_{10}(2\times10^6)},\qquad f=\frac{\sigma_f'(2000)^{b_0}}{S_{ut}}=0.82058$$

La curva corregida de vida finita es:

$$a=\frac{(fS_{ut})^2}{S_e},\qquad b=-\frac13\log_{10}\left(\frac{fS_{ut}}{S_e}\right),\qquad S_f=aN^b$$

### 4. Concentración de esfuerzos

De los ábacos de flexión de ejes redondos con radio de acuerdo, interpolando aproximadamente para $D/d=1.4$:

| Hombro | $r/d$ | $K_t$ aproximado |
|---|---:|---:|
| Izquierdo | 0.10 | 1.75 |
| Derecho | 0.20 | 1.40 |

Con la ecuación de Neuber de los apuntes:

$$\sqrt a_N=0.246-0.00308S_{ut}+1.51\times10^{-5}S_{ut}^2-2.67\times10^{-8}S_{ut}^3=0.04747\ \sqrt{\text{pulg}}$$

$$q=\frac{1}{1+\sqrt a_N/\sqrt r},\qquad K_f=1+q(K_t-1)$$

El esfuerzo medio es nulo y la amplitud local es:

$$\sigma_a=K_f\frac{32M}{\pi D_s^3}$$

### 5. Determinación iterativa del diámetro

La condición de diseño para la vida solicitada es:

$$n_d=\frac{S_f(N,D_s)}{\sigma_a(d)}\ge1.6$$

En el hombro izquierdo, $D_s=d$, $r=0.1d$ y $M=20$ kip·pulg. Como $k_b$ y $q$ dependen de $d$, se resuelve por tanteos:

| $d$ (pulg) | $S_f$ (ksi) | $\sigma_a$ (ksi) | $n$ |
|---:|---:|---:|---:|
| 2.00 | 40.34 | 42.73 | 0.944 |
| 2.25 | 39.66 | 30.08 | 1.319 |
| 2.40 | 39.30 | 24.81 | 1.584 |
| 2.41 | 39.27 | 24.51 | 1.603 |
| 2.50 | 39.07 | 21.97 | 1.778 |

La raíz aproximada es $d=2.40866$ pulg. En esa sección $k_b=0.79269$, $K_f=1.68385$, $S_e=36.19$ ksi, $S_f=39.28$ ksi y $\sigma_a=24.55$ ksi.

<script type="text/tikz">
\begin{tikzpicture}[x=2cm,y=.065cm,>=stealth,font=\small]
\definecolor{ink}{HTML}{355873}
\draw[->] (0,0)--(4.3,0) node[right]{$N$};\draw[->] (0,0)--(0,110) node[above]{$S_f$ (ksi)};
\foreach \x/\n in {0/3,1/4,2/5,3/6,4/7}{\draw[gray!25] (\x,0)--(\x,103);\node[below] at (\x,0){$10^{\n}$};}
\foreach \y in {20,40,60,80,100}{\draw[gray!25] (0,\y)--(4,\y);\node[left] at (0,\y){\y};}
\draw[ink,very thick,domain=0:3,samples=70] plot (\x,{269.5967*10^(-.1453445*(\x+3))});\draw[ink,very thick] (3,36.195)--(4,36.195);
\draw[red!70!black,dashed] (0,39.276)--(2.755875,39.276)--(2.755875,0);
\fill[red!70!black] (2.755875,39.276) circle (2.5pt);\node[red!70!black,above right] at (2.755875,43){$N=570000$};
\node[ink,above right] at (3.1,36.2){$S_e$};
\end{tikzpicture}
</script>

*Figura 3. Curva S–N corregida en el hombro izquierdo para el diámetro calculado. El esfuerzo de diseño es $S_f/n_d$.*

### 6. Verificación de las otras secciones y fluencia

Para el diámetro calculado se verifica la resistencia a fatiga en las otras estaciones y se emplea $n_y=S_y/(K_t\sigma_{nom})$ para la fluencia superficial. Se desprecia el cortante transversal en la superficie extrema de flexión.

| Sección | $n_f$ a 570000 ciclos | $n_y$ |
|---|---:|---:|
| Hombro izquierdo | 1.60 | 2.62 |
| Bajo la carga | 4.70 | 8.37 |
| Hombro derecho | 6.53 | 10.90 |

### 7. Resultado final

$$\boxed{d_{\min}\approx2.41\ \text{pulg}=61.2\ \text{mm}}$$

Como selección práctica se propone $d=2.50$ pulg, para el cual el hombro izquierdo tiene un factor de seguridad a la vida solicitada de aproximadamente 1.78. La sección gobernante es el hombro izquierdo. El resultado es aproximado debido a la lectura de los ábacos y a las hipótesis indicadas.