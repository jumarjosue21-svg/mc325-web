> **Resumen.** Se resuelven paso a paso doce problemas completos de vigas de sección variable: (1) un ejemplo numérico de viga simplemente apoyada con carga triangular resuelto por integración numérica con 40 tramos; (2) cinco problemas resueltos en forma analítica cerrada mediante cambio de variable adimensional (Problemas 35 a 39); (3) tres problemas con carga por peso propio (Problemas 40 a 42); (4) una viga con rigidez escalonada por tramos (Problema 43); y (5) dos problemas inversos de vigas de resistencia constante (Problemas 44 y 45).

---

## 1. Ejemplo numérico: viga simplemente apoyada con carga triangular

**Enunciado.** Calcular la deflexión máxima de la viga de sección variablemente continua mostrada en la Fig. 4, que está sometida a la acción de una carga que varía linealmente desde $q_1$ hasta $q_2$. Considere los siguientes valores: $q_1 = 0$, $q_2 = 20\text{ kN/m}$, $h_1 = 0{,}20\text{ m}$, $h_2 = 0{,}50\text{ m}$, $L = 5\text{ m}$, $E = 200\text{ GPa}$.

![Figura 4: Viga del ejemplo: (a) viga con la carga triangular; (b) discretización en tramos de longitud dx](imagen/fig4.png)

*El ancho $b = 0{,}25\text{ m}$ no figura en el enunciado; se dedujo de $I(0) = 1{,}667 \times 10^{-4}\text{ m}^4$ de la tabla.*

**Solución.** La viga se divide en $40$ tramos de $\Delta x = 0{,}125\text{ m}$ y se aplican las ecuaciones de recurrencia del trapecio junto con la corrección del giro inicial, con $q(x) = 4x\text{ kN/m}$, $h(x) = 0{,}20 + 0{,}06x\text{ m}$ e $I(x) = bh^3/12$. La tabla completa de los 40 tramos se presenta en el Apéndice al final de este capítulo. Los diagramas de carga, cortante, momento flector, momento reducido, giro y deflexión se muestran en las Figs. 5, 6 y 7.

![Figura 5: Diagrama de cargas y diagrama de fuerzas cortantes](imagen/fig5.png)

![Figura 6: Diagrama de momentos flectores y de momentos reducidos (unidades de la tabla)](imagen/fig6.png)

> **Nota sobre unidades.** $M/EI = 5{,}593 \times 10^{-8}$ en $x = 0{,}125\text{ m}$ solo se obtiene con $M$ en $\text{kN}\cdot\text{m}$ y $EI$ en $\text{N}\cdot\text{m}^2$ ($E = 200 \times 10^9\text{ Pa}$): las columnas $M/EI$, $\theta'$, $w'$, $\theta$ y $w$ de la tabla están en unidades mixtas y deben multiplicarse por $10^3$ para expresarse en $\text{rad}$ y $\text{m}$. Con unidades coherentes, la deflexión máxima es $5{,}045 \times 10^{-4}\text{ m} = 0{,}505\text{ mm}$.

| Magnitud | Valor de la tabla | Con unidades coherentes | Unidad |
| :--- | :---: | :---: | :---: |
| $V_0$ | $16{,}6719$ | $16{,}6719$ | $\text{kN}$ |
| $M_{\max}$ | $32{,}0742$ | $32{,}0742$ | $\text{kN}\cdot\text{m}$ |
| $\theta(0)$ | $-4{,}058\text{E-}07$ | $-4{,}058\text{E-}04$ | $\text{rad}$ |
| $\theta(L)$ | $+2{,}697\text{E-}07$ | $+2{,}697\text{E-}04$ | $\text{rad}$ |
| $\vert{}w\vert{}_{\max}$ ($n=40$) | $5{,}045\text{E-}07$ | $5{,}045\text{E-}04$ ($0{,}505\text{ mm}$) | $\text{m}$ |

### Una fila calculada a mano ($x_1 = 0{,}125\text{ m}$)

Para comprobar el método se repite la fila $x = 0{,}125\text{ m}$ de la tabla ($\Delta x = 0{,}125\text{ m}$; $q_1 = 0{,}5\text{ kN/m}$; $V_0 = 16{,}6719\text{ kN}$). Primero el cortante y el momento:

$$V_1 = 16{,}6719 - 0{,}5(0{,}5 + 0)(0{,}125) = 16{,}6406\text{ kN}$$

$$M_1 = 0 + 0{,}5(16{,}6406 + 16{,}6719)(0{,}125) = 2{,}0820\text{ kN}\cdot\text{m}$$

Luego la altura y la inercia en $x_1$:

$$h(x_1) = 0{,}20 + 0{,}06(0{,}125) = 0{,}2075\text{ m}; \qquad I(x_1) = \frac{0{,}25(0{,}2075)^3}{12} = 1{,}861 \times 10^{-4}\text{ m}^4$$

El momento reducido, con $EI = 200 \times 10^9 \times 1{,}861 \times 10^{-4} = 3{,}722 \times 10^7\text{ N}\cdot\text{m}^2$ (en las unidades de la tabla, con $M$ en $\text{kN}\cdot\text{m}$):

$$\left(\frac{M}{EI}\right)_1 = \frac{2{,}0820}{3{,}722 \times 10^7} = 5{,}593 \times 10^{-8}$$

Como en el punto $0$ el momento es nulo, $(M/EI)_0 = 0$ y los valores provisionales de giro y deflexión, con $\theta'_0 = w'_0 = 0$, son:

$$\theta'_1 = 0 + 0{,}5(5{,}593 \times 10^{-8} + 0)(0{,}125) = 3{,}496 \times 10^{-9}$$

$$w'_1 = 0 + 0{,}5(3{,}496 \times 10^{-9} + 0)(0{,}125) = 2{,}185 \times 10^{-10}$$

Para el giro inicial se necesita la deflexión provisional en el apoyo derecho, $w'(L) = 2{,}029 \times 10^{-6}$ (última fila de la tabla), de modo que $b = w'(L)/L = 2{,}029 \times 10^{-6}/5 = 4{,}058 \times 10^{-7}$ y $\theta_0 = -b$. Los valores corregidos son:

$$\theta_1 = \theta'_1 - b = 3{,}496 \times 10^{-9} - 4{,}058 \times 10^{-7} = -4{,}023 \times 10^{-7}$$

$$w_1 = w'_1 - b\,x_1 = 2{,}185 \times 10^{-10} - 4{,}058 \times 10^{-7}(0{,}125) = -5{,}050 \times 10^{-8}$$

![Figura 7: Diagrama de giros y de deflexiones (unidades de la tabla)](imagen/fig7.png)

> **Observación física.** El máximo de $M/EI$ no coincide con el máximo de $M$. En la tabla, $M/EI$ alcanza su mayor valor ($\approx 2{,}255 \times 10^{-7}$) hacia $x \approx 1{,}375\text{ m}$, mientras que $M$ es máximo en $x = 2{,}875\text{ m}$: en esa zona la sección es más delgada y la curvatura crece. Además, $V_0 = 16{,}6719\text{ kN}$ difiere solo $0{,}03\%$ del valor analítico $q_2 L/6 = 16{,}6667\text{ kN}$ por la discretización del trapecio.

**Resultados del ejemplo numérico:**
* $V_0 = 16{,}6719\text{ kN}$, $M_{\max} = 32{,}0742\text{ kN}\cdot\text{m}$ en $x = 2{,}875\text{ m}$.
* $\theta(0) = -4{,}058 \times 10^{-4}\text{ rad}$ y $\theta(L) = +2{,}697 \times 10^{-4}\text{ rad}$.
* $\vert{}w\vert{}_{\max} = 5{,}045 \times 10^{-4}\text{ m} = 0{,}505\text{ mm}$ en $x \approx 2{,}21\text{–}2{,}25\text{ m}$, donde el giro se anula.

---

## 2. Problema 35: viga troncocónica con carga puntual en el extremo

**Enunciado.** Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{\max}$, $|f|_{\max}$ y $|\theta|_{\max}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro en el extremo libre.

![Figura 8: Enunciado del Problema 35: voladizo troncocónico de longitud L, diámetro 3d en el empotramiento y d en el extremo libre](imagen/fig8.png)

**Datos.** Voladizo de sección circular, con diámetro $3d$ en $x = 0$ y $d$ en $x = L$ que varía de forma lineal. Carga concentrada $P$ en el extremo libre. Módulo $E$ constante.

**Paso 1: esquema y fuerzas internas.** Se coloca el eje $x$ desde el empotramiento y se corta la viga en la sección $x$ (Fig. 9a). El tramo libre tiene longitud $L - x$ y sobre él solo actúa $P$ en el extremo libre, a distancia $L - x$ de la sección (Fig. 9b):

$$V_x = P, \qquad M_x = P(L - x)$$

El momento es máximo en el empotramiento, $x = 0$: $M_{\max} = PL$.

![Figura 9: Problema 35: (a) viga, coordenadas y corte en la sección x; (b) tramo libre en equilibrio; (c) sección transversal x-x](imagen/fig9.png)

**Paso 2: variación de la sección.** El diámetro varía linealmente de $3d$ a $d$ a lo largo de $L$:

$$d_x = 3d - \frac{2d}{L}x = d\left(3 - \frac{2x}{L}\right)$$

$$A_x = \frac{\pi}{4}d_x^2 = \frac{\pi}{4}d^2\left(3 - \frac{2x}{L}\right)^2, \qquad I_x = \frac{\pi}{64}d_x^4 = \frac{\pi}{64}d^4\left(3 - \frac{2x}{L}\right)^4$$

**Paso 3: cálculo del esfuerzo.** La fibra extrema está a $y = d_x/2 = \frac{d}{2}(3 - 2x/L)$. Entonces:

$$\sigma_x = \frac{M_x y}{I_x} = \frac{P(L - x)\,\frac{d}{2}\left(3 - \frac{2x}{L}\right)}{\frac{\pi}{64}d^4\left(3 - \frac{2x}{L}\right)^4} = \frac{32PL}{\pi d^3} \cdot \frac{1 - \frac{x}{L}}{\left(3 - \frac{2x}{L}\right)^3}$$

Con $\alpha = x/L$ se define el esfuerzo adimensional dividiendo entre $32PL/(\pi d^3)$:

$$\sigma'(\alpha) = \frac{\sigma_x}{32PL/(\pi d^3)} = \frac{1 - \alpha}{(3 - 2\alpha)^3}, \qquad 0 \le \alpha \le 1$$

| $\alpha$ | $0$ | $0{,}25$ | $0{,}50$ | $0{,}75$ | $0{,}90$ | $1{,}00$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| $\sigma'$ | $0{,}0370$ | $0{,}0480$ | $0{,}0625$ | $0{,}0741$ | $0{,}0579$ | $0$ |

![Figura 10: Problema 35: perfil de esfuerzos adimensionales. El máximo ocurre en alpha = 3/4 y cae a cero en el extremo libre](imagen/fig10.png)

**Paso 4: sección del esfuerzo máximo.** Derivando $\sigma'(\alpha)$ con la regla del producto:

$$\frac{d\sigma'}{d\alpha} = -(3 - 2\alpha)^{-3} + (1 - \alpha)(-3)(3 - 2\alpha)^{-4}(-2) = \frac{3 - 4\alpha}{(3 - 2\alpha)^4} = 0 \implies \alpha = \frac{3}{4} \quad \left(x = \frac{3L}{4}\right)$$

En $\alpha = 3/4$, $\sigma' = \frac{1/4}{(3/2)^3} = \frac{2}{27}$, de donde:

$$\sigma_{\max} = \frac{32PL}{\pi d^3} \cdot \frac{2}{27} = \frac{64PL}{27\pi d^3} \approx 0{,}7545\,\frac{PL}{d^3}$$

**Paso 5: cálculo del giro.** Sustituyendo $M_x$ e $I_x$, con $u = x/L$ y $w = 3 - 2u$ ($du = -dw/2$, límites de $w = 1$ a $w = 3$ al invertirlos):

$$\theta = \frac{64PL^2}{E\pi d^4}\int_0^1 \frac{1 - u}{(3 - 2u)^4}\,du = \frac{64PL^2}{E\pi d^4} \cdot \frac{1}{4}\int_1^3 \left(w^{-3} - w^{-4}\right)dw = \frac{160}{81}\frac{PL^2}{E\pi d^4} \approx 0{,}6287\,\frac{PL^2}{Ed^4}\text{ rad}$$

**Paso 6: cálculo de la deflexión.** Con el brazo $L - x = L(1 - u)$ y $w = 3 - 2u$:

$$\delta_{\max} = \frac{64PL^3}{E\pi d^4}\int_0^1 \frac{(1 - u)^2}{(3 - 2u)^4}\,du = \frac{64PL^3}{E\pi d^4} \cdot \frac{1}{8}\int_1^3 \left(w^{-2} - 2w^{-3} + w^{-4}\right)dw = \frac{64}{81}\frac{PL^3}{E\pi d^4} \approx 0{,}2515\,\frac{PL^3}{Ed^4}$$

**Paso 7: comparación con la viga de sección constante.** La viga de referencia es un cilindro de diámetro $3d$ ($I_{\text{ref}} = 81\pi d^4/64$):

$$\sigma_{\text{ref}} = \frac{32PL}{27\pi d^3}, \qquad \theta_{\text{ref}} = \frac{32}{81}\frac{PL^2}{E\pi d^4}, \qquad \delta_{\text{ref}} = \frac{64}{243}\frac{PL^3}{E\pi d^4}$$

$$\frac{\sigma_{\max}}{\sigma_{\text{ref}}} = 2, \qquad \frac{\delta_{\max}}{\delta_{\text{ref}}} = 3, \qquad \frac{\theta}{\theta_{\text{ref}}} = 5$$

**Resultados del Problema 35:**
* Sección del esfuerzo máximo: $x = \frac{3L}{4}$, con $\sigma_{\max} = \frac{64PL}{27\pi d^3}$ ($2$ veces el de la viga constante).
* Deflexión máxima (extremo libre): $\delta_{\max} = \frac{64}{81}\frac{PL^3}{E\pi d^4} \approx 0{,}2515\,\frac{PL^3}{Ed^4}$ ($3$ veces).
* Giro en el extremo libre: $\theta = \frac{160}{81}\frac{PL^2}{E\pi d^4} \approx 0{,}6287\,\frac{PL^2}{Ed^4}\text{ rad}$ ($5$ veces).

---

## 3. Problema 36: viga rectangular de altura variable con carga uniforme y puntual

**Enunciado.** Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{\max}$, $|f|_{\max}$ y $|\theta|_{\max}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro en el extremo libre.

![Figura 11: Enunciado del Problema 36: voladizo rectangular de ancho b constante, altura 3h en el empotramiento y h en el extremo libre](imagen/fig11.png)

**Datos.** Voladizo de longitud $L$ y sección rectangular de ancho $b$ constante, cuya altura disminuye linealmente de $3h$ a $h$. Carga uniforme $q$ sobre toda la longitud y carga concentrada $P = 3qL$ en el extremo libre.

**Paso 1: esquema y fuerzas internas.** Cortando en la sección $x$ (Fig. 12), el tramo libre de longitud $L - x$ soporta $q(L - x)$ aplicada a $(L - x)/2$ y $3qL$ aplicada a $L - x$:

$$V_x = q(L - x) + 3qL = qL\left(4 - \frac{x}{L}\right)$$

$$M_x = 3qL(L - x) + \frac{1}{2}q(L - x)^2 = qL^2\left[3\left(1 - \frac{x}{L}\right) + \frac{1}{2}\left(1 - \frac{x}{L}\right)^2\right]$$

En el empotramiento ($x = 0$): $M_{\max} = 3{,}5\,qL^2$.

**Paso 2: variación del peralte.**

$$h_x = 3h - \frac{2h}{L}x = h\left(3 - \frac{2x}{L}\right), \qquad I_x = \frac{1}{12}b h_x^3 = \frac{bh^3}{12}\left(3 - \frac{2x}{L}\right)^3$$

**Paso 3: cálculo del esfuerzo normal.** Con $c = h_x/2$ y $\alpha = x/L$:

$$\sigma_x = \frac{6M_x}{bh_x^2} = \frac{6qL^2}{bh^2} \cdot \frac{3(1 - \alpha) + \frac{1}{2}(1 - \alpha)^2}{(3 - 2\alpha)^2} \implies \sigma'(\alpha) = \frac{\sigma_x}{6qL^2/(bh^2)} = \frac{(1 - \alpha)(7 - \alpha)}{2(3 - 2\alpha)^2}, \quad 0 \le \alpha \le 1$$

| $\alpha$ | $0$ | $0{,}2$ | $0{,}4$ | $0{,}6$ | $0{,}8$ | $1{,}0$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| $\sigma'$ | $0{,}3889$ | $0{,}4024$ | $0{,}4091$ | $0{,}3951$ | $0{,}3163$ | $0$ |

![Figura 12: Problema 36: (a) viga, cargas y corte en la sección x; (b) tramo libre en equilibrio; (c) sección rectangular x-x](imagen/fig12.png)

**Paso 4: sección del esfuerzo máximo.** Derivando $\sigma' = \frac{7 - 8\alpha + \alpha^2}{2(3 - 2\alpha)^2}$ por la regla del cociente:

$$\frac{d\sigma'}{d\alpha} = \frac{(3 - 2\alpha)(8 - 20\alpha)}{4(3 - 2\alpha)^4} = \frac{2 - 5\alpha}{(3 - 2\alpha)^3} = 0 \implies \alpha = \frac{2}{5} \quad (x = 0{,}4L)$$

En ese punto, $\sigma'(0{,}4) = \frac{(0{,}6)(6{,}6)}{2(2{,}2)^2} = \frac{9}{22}$, por tanto:

$$\sigma_{\max} = \frac{6qL^2}{bh^2} \cdot \frac{9}{22} = \frac{27qL^2}{11bh^2} \approx 2{,}455\,\frac{qL^2}{bh^2}$$

![Figura 13: Problema 36: perfil de esfuerzos adimensionales. El máximo está en alpha = 2/5](imagen/fig13.png)

**Paso 5: cálculo del giro.** Con $u = x/L$ y $w = 3 - 2u$ (límites $w = 1$ a $3$):

$$\theta = \frac{6qL^3}{Ebh^3}\int_0^1 \frac{(1 - u)(7 - u)}{(3 - 2u)^3}\,du = \frac{6qL^3}{8Ebh^3}\int_1^3 \left(\frac{1}{w} + \frac{10}{w^2} - \frac{11}{w^3}\right)dw = \left(\frac{3}{4}\ln 3 + \frac{4}{3}\right)\frac{qL^3}{Ebh^3} \approx 2{,}157\,\frac{qL^3}{Ebh^3}\text{ rad}$$

**Paso 6: cálculo de la deflexión.** Con el brazo $L - x = L(1 - u)$ y $w = 3 - 2u$:

$$\delta_{\max} = \frac{6qL^4}{Ebh^3}\int_0^1 \frac{(1 - u)^2(7 - u)}{(3 - 2u)^3}\,du = \frac{6qL^4}{16Ebh^3}\int_1^3 \left(1 + \frac{9}{w} - \frac{21}{w^2} + \frac{11}{w^3}\right)dw = \left(\frac{27}{8}\ln 3 - \frac{8}{3}\right)\frac{qL^4}{Ebh^3} \approx 1{,}041\,\frac{qL^4}{Ebh^3}$$

**Paso 7: comparación con la viga de sección constante.** Con altura $3h$ constante ($I_{\text{ref}} = 9bh^3/4$):

$$\sigma_{\text{ref}} = \frac{7qL^2}{3bh^2}, \qquad \theta_{\text{ref}} = \frac{20}{27}\frac{qL^3}{Ebh^3}, \qquad \delta_{\text{ref}} = \frac{1}{2}\frac{qL^4}{Ebh^3}$$

$$\frac{\sigma_{\max}}{\sigma_{\text{ref}}} = \frac{81}{77} \approx 1{,}05, \qquad \frac{\delta_{\max}}{\delta_{\text{ref}}} = 2\left(\frac{27}{8}\ln 3 - \frac{8}{3}\right) \approx 2{,}08, \qquad \frac{\theta}{\theta_{\text{ref}}} = \frac{27}{20}\left(\frac{3}{4}\ln 3 + \frac{4}{3}\right) \approx 2{,}91$$

**Resultados del Problema 36:**
* Sección del esfuerzo máximo: $x = 0{,}4L$, con $\sigma_{\max} = \frac{27qL^2}{11bh^2}$ ($\approx 1{,}05$ veces).
* Deflexión máxima (extremo libre): $\delta_{\max} = \left(\frac{27}{8}\ln 3 - \frac{8}{3}\right)\frac{qL^4}{Ebh^3} \approx 1{,}041\,\frac{qL^4}{Ebh^3}$ ($\approx 2{,}08$ veces).
* Giro en el extremo libre: $\theta = \left(\frac{3}{4}\ln 3 + \frac{4}{3}\right)\frac{qL^3}{Ebh^3} \approx 2{,}157\,\frac{qL^3}{Ebh^3}\text{ rad}$ ($\approx 2{,}91$ veces).

---

## 4. Problema 37: viga troncocónica en voladizo con carga triangular

**Enunciado.** Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{\max}$, $|f|_{\max}$ y $|\theta|_{\max}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro máximo.

![Figura 14: Enunciado del Problema 37: voladizo troncocónico con carga triangular creciente de 0 a q hacia el extremo libre](imagen/fig14.png)

**Datos.** Voladizo de sección circular, diámetro $3d$ en $x = 0$ y $d$ en $x = L$. Carga distribuida triangular $q(x) = q(x/L)$ hacia abajo. Módulo $E$ constante.

**Paso 1: esquema y fuerzas internas.** Sobre el tramo libre $[x, L]$ actúa una carga trapezoidal que pasa de $q(x/L)$ en el corte a $q$ en el extremo libre (Fig. 15b). Descomponiendo el trapecio en rectángulo y triángulo:

$$V_x = \frac{qx(L - x)}{L} + \frac{q(L - x)^2}{2L} = \frac{qL}{2}\left[1 - \left(\frac{x}{L}\right)^2\right]$$

$$M_x = \frac{qx(L - x)^2}{2L} + \frac{q(L - x)^3}{3L} = \frac{qL^2}{6}\left(1 - \frac{x}{L}\right)^2\left(2 + \frac{x}{L}\right)$$

En el empotramiento ($x = 0$): $M_{\max} = qL^2/3$.

**Paso 2: variación de la sección.**

$$d_x = d\left(3 - \frac{2x}{L}\right), \qquad A_x = \frac{\pi}{4}d^2\left(3 - \frac{2x}{L}\right)^2, \qquad I_x = \frac{\pi}{64}d^4\left(3 - \frac{2x}{L}\right)^4$$

**Paso 3: cálculo del esfuerzo.** Con $y = d_x/2$ y $\alpha = x/L$:

$$\sigma_x = \frac{32qL^2}{\pi d^3} \cdot \frac{(1 - x/L)^2(2 + x/L)}{6(3 - 2x/L)^3} \implies \sigma'(\alpha) = \frac{\sigma_x}{32qL^2/(\pi d^3)} = \frac{(1 - \alpha)^2(2 + \alpha)}{6(3 - 2\alpha)^3}, \quad 0 \le \alpha \le 1$$

| $\alpha$ | $0$ | $0{,}20$ | $1/3$ | $0{,}50$ | $0{,}75$ | $1{,}00$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| $\sigma'$ | $0{,}01235$ | $0{,}01335$ | $0{,}01361$ | $0{,}01302$ | $0{,}00849$ | $0$ |

![Figura 15: Problema 37: (a) viga, coordenadas y corte en la sección x; (b) tramo libre en equilibrio; (c) sección transversal x-x](imagen/fig15.png)

**Paso 4: sección del esfuerzo máximo.** Derivando $\sigma'(\alpha)$:

$$\frac{d\sigma'}{d\alpha} = \frac{(1 - \alpha)(1 - 3\alpha)}{2(3 - 2\alpha)^4} = 0 \implies \alpha = \frac{1}{3} \quad \left(x = \frac{L}{3}\right)$$

En $\alpha = 1/3$, $\sigma'(1/3) = \frac{2}{147}$, por tanto:

$$\sigma_{\max} = \frac{32qL^2}{\pi d^3} \cdot \frac{2}{147} = \frac{64qL^2}{147\pi d^3} \approx 0{,}1386\,\frac{qL^2}{d^3}$$

![Figura 16: Problema 37: perfil de esfuerzos adimensionales. El máximo está en alpha = 1/3](imagen/fig16.png)

**Paso 5: cálculo del giro.** Con $u = x/L$ y $w = 3 - 2u$ (límites $w = 1$ a $3$):

$$\theta = \frac{32qL^3}{3E\pi d^4}\int_0^1 \frac{(1 - u)^2(2 + u)}{(3 - 2u)^4}\,du = \frac{32qL^3}{48E\pi d^4}\int_1^3 \left(-\frac{1}{w} + \frac{9}{w^2} - \frac{15}{w^3} + \frac{7}{w^4}\right)dw = \left(\frac{256}{243} - \frac{2}{3}\ln 3\right)\frac{qL^3}{E\pi d^4} \approx 0{,}1022\,\frac{qL^3}{Ed^4}\text{ rad}$$

**Paso 6: cálculo de la deflexión.** Con el brazo $L - x = L(1 - u)$ y $w = 3 - 2u$:

$$\delta_{\max} = \frac{32qL^4}{3E\pi d^4}\int_0^1 \frac{(1 - u)^3(2 + u)}{(3 - 2u)^4}\,du = \frac{32qL^4}{96E\pi d^4}\int_1^3 \left(-1 + \frac{10}{w} - \frac{24}{w^2} + \frac{22}{w^3} - \frac{7}{w^4}\right)dw = \left(\frac{10}{3}\ln 3 - \frac{848}{243}\right)\frac{qL^4}{E\pi d^4} \approx 0{,}05486\,\frac{qL^4}{Ed^4}$$

**Paso 7: comparación con la viga de sección constante.** Cilindro de diámetro $3d$ ($I_{\text{ref}} = 81\pi d^4/64$):

$$\sigma_{\text{ref}} = \frac{32qL^2}{81\pi d^3}, \qquad \theta_{\text{ref}} = \frac{8}{81}\frac{qL^3}{E\pi d^4}, \qquad \delta_{\text{ref}} = \frac{88}{1215}\frac{qL^4}{E\pi d^4}$$

$$\frac{\sigma_{\max}}{\sigma_{\text{ref}}} = \frac{54}{49} \approx 1{,}10, \qquad \frac{\delta_{\max}}{\delta_{\text{ref}}} = \frac{2025}{44}\ln 3 - \frac{530}{11} \approx 2{,}38, \qquad \frac{\theta}{\theta_{\text{ref}}} = \frac{32}{3} - \frac{27}{4}\ln 3 \approx 3{,}25$$

**Resultados del Problema 37:**
* Sección del esfuerzo máximo: $x = L/3$, con $\sigma_{\max} = \frac{64qL^2}{147\pi d^3} \approx 0{,}1386\,\frac{qL^2}{d^3}$ ($1{,}10$ veces).
* Deflexión máxima (extremo libre): $\delta_{\max} = \left(\frac{10}{3}\ln 3 - \frac{848}{243}\right)\frac{qL^4}{E\pi d^4} \approx 0{,}05486\,\frac{qL^4}{Ed^4}$ ($2{,}38$ veces).
* Giro máximo (extremo libre): $\theta = \left(\frac{256}{243} - \frac{2}{3}\ln 3\right)\frac{qL^3}{E\pi d^4} \approx 0{,}1022\,\frac{qL^3}{Ed^4}\text{ rad}$ ($3{,}25$ veces).

---

## 5. Problema 38: viga simplemente apoyada de altura variable con carga uniforme

**Enunciado.** Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{\max}$, $|f|_{\max}$ y $|\theta|_{\max}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro máximo.

![Figura 17: Enunciado del Problema 38: viga simplemente apoyada rectangular de ancho b constante, altura h en los apoyos y 2h en el centro](imagen/fig17.png)

**Datos.** Viga simplemente apoyada de luz $L$ y sección rectangular de ancho $b$ constante, cuya altura crece linealmente de $h$ en los apoyos a $2h$ en el centro del claro ($x = L/2$). Carga uniforme $q$ en toda la longitud. Por simetría, basta analizar el tramo izquierdo $0 \le x \le L/2$.

**Paso 1: esquema y fuerzas internas.** Reacciones $R_A = R_B = qL/2$ (Fig. 18a). En $x \in [0, L/2]$:

$$V_x = \frac{qL}{2} - qx = \frac{qL}{2}\left(1 - \frac{2x}{L}\right), \qquad M_x = \frac{qL}{2}x - \frac{qx^2}{2} = \frac{qL^2}{2}\frac{x}{L}\left(1 - \frac{x}{L}\right)$$

En el centro del claro ($x = L/2$): $M_{\max} = qL^2/8$.

**Paso 2: variación del peralte ($0 \le x \le L/2$).**

$$h_x = h + \frac{2h - h}{L/2}x = h\left(1 + \frac{2x}{L}\right), \qquad I_x = \frac{1}{12}b h_x^3 = \frac{bh^3}{12}\left(1 + \frac{2x}{L}\right)^3$$

**Paso 3: cálculo del esfuerzo normal.** Con $c = h_x/2$ y $\alpha = x/L$:

$$\sigma_x = \frac{6M_x}{bh_x^2} = \frac{6qL^2}{bh^2} \cdot \frac{(x/L)(1 - x/L)}{2(1 + 2x/L)^2} \implies \sigma'(\alpha) = \frac{\sigma_x}{6qL^2/(bh^2)} = \frac{\alpha(1 - \alpha)}{2(1 + 2\alpha)^2}, \quad 0 \le \alpha \le \frac{1}{2}$$

| $\alpha$ | $0$ | $0{,}10$ | $0{,}25$ | $0{,}40$ | $0{,}50$ | $0{,}75$ | $1{,}00$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $\sigma'$ | $0$ | $0{,}03125$ | $0{,}04167$ | $0{,}03704$ | $0{,}03125$ | $0{,}04167$ | $0$ |

![Figura 18: Problema 38: (a) viga simétrica y corte en el tramo izquierdo; (b) tramo izquierdo en equilibrio; (c) sección rectangular x-x](imagen/fig18.png)

**Paso 4: secciones del esfuerzo máximo.** Derivando en $[0, 1/2]$:

$$\frac{d\sigma'}{d\alpha} = \frac{1 - 4\alpha}{2(1 + 2\alpha)^3} = 0 \implies \alpha = \frac{1}{4}$$

Por simetría, el máximo ocurre en $x = L/4$ y $x = 3L/4$, donde $\sigma' = 1/24$:

$$\sigma_{\max} = \frac{6qL^2}{bh^2} \cdot \frac{1}{24} = \frac{qL^2}{4bh^2} = 0{,}2500\,\frac{qL^2}{bh^2}$$

![Figura 19: Problema 38: perfil simétrico de esfuerzos. Los máximos están en alpha = 1/4 y alpha = 3/4](imagen/fig19.png)

**Paso 5: cálculo del giro.** Integrando en $[0, L/2]$ con $u = x/L$ y $w = 1 + 2u$ ($du = dw/2$, límites $w = 1$ a $2$):

$$\theta_{\max} = \frac{6qL^3}{Ebh^3}\int_0^{1/2} \frac{u(1 - u)}{(1 + 2u)^3}\,du = \frac{6qL^3}{8Ebh^3}\int_1^2 \left(-\frac{1}{w} + \frac{4}{w^2} - \frac{3}{w^3}\right)dw = \left(\frac{21}{32} - \frac{3}{4}\ln 2\right)\frac{qL^3}{Ebh^3} \approx 0{,}1364\,\frac{qL^3}{Ebh^3}\text{ rad}$$

**Paso 6: cálculo de la deflexión.** Con el brazo $x = Lu$ y $w = 1 + 2u$:

$$\delta_{\max} = \frac{6qL^4}{Ebh^3}\int_0^{1/2} \frac{u^2(1 - u)}{(1 + 2u)^3}\,du = \frac{6qL^4}{16Ebh^3}\int_1^2 \left(-1 + \frac{5}{w} - \frac{7}{w^2} + \frac{3}{w^3}\right)dw = \left(\frac{15}{8}\ln 2 - \frac{81}{64}\right)\frac{qL^4}{Ebh^3} \approx 0{,}03403\,\frac{qL^4}{Ebh^3}$$

**Paso 7: comparación con la viga de sección constante.** Sección rectangular $b \times 2h$ ($I_{\text{ref}} = 2bh^3/3$):

$$\sigma_{\text{ref}} = \frac{3}{16}\frac{qL^2}{bh^2}, \qquad \theta_{\text{ref}} = \frac{1}{16}\frac{qL^3}{Ebh^3}, \qquad \delta_{\text{ref}} = \frac{5}{256}\frac{qL^4}{Ebh^3}$$

$$\frac{\sigma_{\max}}{\sigma_{\text{ref}}} = \frac{4}{3} \approx 1{,}33, \qquad \frac{\delta_{\max}}{\delta_{\text{ref}}} = 96\ln 2 - \frac{324}{5} \approx 1{,}74, \qquad \frac{\theta_{\max}}{\theta_{\text{ref}}} = \frac{21}{2} - 12\ln 2 \approx 2{,}18$$

**Resultados del Problema 38:**
* Secciones del esfuerzo máximo: $x = L/4$ y $x = 3L/4$, con $\sigma_{\max} = \frac{qL^2}{4bh^2}$ ($1{,}33$ veces).
* Deflexión máxima (centro del claro): $\delta_{\max} = \left(\frac{15}{8}\ln 2 - \frac{81}{64}\right)\frac{qL^4}{Ebh^3} \approx 0{,}03403\,\frac{qL^4}{Ebh^3}$ ($1{,}74$ veces).
* Giro máximo (en los apoyos): $\theta_{\max} = \left(\frac{21}{32} - \frac{3}{4}\ln 2\right)\frac{qL^3}{Ebh^3} \approx 0{,}1364\,\frac{qL^3}{Ebh^3}\text{ rad}$ ($2{,}18$ veces).

---

## 6. Problema 39: viga simplemente apoyada troncocónica con carga puntual

**Enunciado.** Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{\max}$, $|f|_{\max}$ y $|\theta|_{\max}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro máximo.

![Figura 20: Enunciado del Problema 39: viga simplemente apoyada troncocónica simétrica con diámetro d en los apoyos y 2d en el centro](imagen/fig20.png)

**Datos.** Viga simplemente apoyada de sección circular maciza de longitud $L$, con diámetro $d$ en los apoyos y $2d$ en el centro del claro ($x = L/2$). Carga puntual $P$ en el centro del claro. Módulo $E$ constante.

**Paso 1: esquema y fuerzas internas.** Reacciones $R_A = R_B = P/2$ (Fig. 21a). En el tramo izquierdo $0 \le x \le L/2$:

$$V_x = \frac{P}{2}, \qquad M_x = \frac{P}{2}x = \frac{PL}{2}\left(\frac{x}{L}\right), \qquad M_{\max} = \frac{PL}{4}$$

![Figura 21: Problema 39: (a) viga simétrica y corte en el tramo izquierdo; (b) tramo izquierdo en equilibrio; (c) sección transversal x-x](imagen/fig21.png)

**Paso 2: variación de la sección ($0 \le x \le L/2$).**

$$d_x = d + \frac{2d - d}{L/2}x = d\left(1 + \frac{2x}{L}\right), \qquad I_x = \frac{\pi}{64}d^4\left(1 + \frac{2x}{L}\right)^4$$

**Paso 3: cálculo del esfuerzo.** Sustituyendo con $c = d_x/2$ y $\alpha = x/L$:

$$\sigma_x = \frac{32M_x}{\pi d_x^3} = \frac{32PL}{\pi d^3} \cdot \frac{x/L}{2(1 + 2x/L)^3} \implies \sigma'(\alpha) = \frac{\sigma_x}{32PL/(\pi d^3)} = \frac{\alpha}{2(1 + 2\alpha)^3}, \quad 0 \le \alpha \le \frac{1}{2}$$

| $\alpha$ | $0$ | $0{,}10$ | $0{,}25$ | $0{,}40$ | $0{,}50$ | $0{,}75$ | $1{,}00$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $\sigma'$ | $0$ | $0{,}02894$ | $0{,}03704$ | $0{,}03429$ | $0{,}03125$ | $0{,}03704$ | $0$ |

![Figura 22: Problema 39: perfil simétrico de esfuerzos. Los máximos están en alpha = 1/4 y alpha = 3/4](imagen/fig22.png)

**Paso 4: secciones del esfuerzo máximo.** Derivando en $[0, 1/2]$:

$$\frac{d\sigma'}{d\alpha} = \frac{2(1 + 2\alpha)^3 - 12\alpha(1 + 2\alpha)^2}{4(1 + 2\alpha)^6} = \frac{1 - 4\alpha}{2(1 + 2\alpha)^4} = 0 \implies \alpha = \frac{1}{4}$$

Por simetría, el máximo actúa en $x = L/4$ y $x = 3L/4$, donde $\sigma' = 1/27$:

$$\sigma_{\max} = \frac{32PL}{\pi d^3} \cdot \frac{1}{27} = \frac{32PL}{27\pi d^3} \approx 0{,}3773\,\frac{PL}{d^3}$$

**Paso 5: cálculo del giro.** Con $u = x/L$ y $w = 1 + 2u$ ($du = dw/2$, límites $w = 1$ a $2$):

$$\theta_{\max} = \frac{32PL^2}{E\pi d^4}\int_0^{1/2} \frac{u}{(1 + 2u)^4}\,du = \frac{32PL^2}{4E\pi d^4}\int_1^2 \left(w^{-3} - w^{-4}\right)dw = \frac{2}{3}\frac{PL^2}{E\pi d^4} \approx 0{,}2122\,\frac{PL^2}{Ed^4}\text{ rad}$$

**Paso 6: cálculo de la deflexión.** Con el brazo $x = Lu$ y $w = 1 + 2u$:

$$\delta_{\max} = \frac{32PL^3}{E\pi d^4}\int_0^{1/2} \frac{u^2}{(1 + 2u)^4}\,du = \frac{32PL^3}{8E\pi d^4}\int_1^2 \left(w^{-2} - 2w^{-3} + w^{-4}\right)dw = \frac{1}{6}\frac{PL^3}{E\pi d^4} \approx 0{,}05305\,\frac{PL^3}{Ed^4}$$

**Paso 7: comparación con la viga de sección constante.** Cilindro de diámetro $2d$ ($I_{\text{ref}} = \pi d^4/4$):

$$\sigma_{\text{ref}} = \frac{PL}{\pi d^3}, \qquad \theta_{\text{ref}} = \frac{1}{4}\frac{PL^2}{E\pi d^4}, \qquad \delta_{\text{ref}} = \frac{1}{12}\frac{PL^3}{E\pi d^4}$$

$$\frac{\sigma_{\max}}{\sigma_{\text{ref}}} = \frac{32}{27} \approx 1{,}19, \qquad \frac{\delta_{\max}}{\delta_{\text{ref}}} = 2{,}00, \qquad \frac{\theta_{\max}}{\theta_{\text{ref}}} = \frac{8}{3} \approx 2{,}67$$

**Resultados del Problema 39:**
* Secciones del esfuerzo máximo: $x = L/4$ y $x = 3L/4$, con $\sigma_{\max} = \frac{32PL}{27\pi d^3} \approx 0{,}3773\,\frac{PL}{d^3}$ ($1{,}19$ veces).
* Deflexión máxima (centro del claro): $\delta_{\max} = \frac{PL^3}{6E\pi d^4} \approx 0{,}05305\,\frac{PL^3}{Ed^4}$ ($2$ veces).
* Giro máximo (en los apoyos): $\theta_{\max} = \frac{2PL^2}{3E\pi d^4} \approx 0{,}2122\,\frac{PL^2}{Ed^4}\text{ rad}$ ($2{,}67$ veces).

---

## 7. Problema 40: viga simplemente apoyada de altura variable con peso propio

**Enunciado.** Determine los esfuerzos normales máximos $\sigma_{\max}$ debidos al peso propio de las vigas y encuentre la posición de la sección transversal crítica (peligrosa).

![Figura 23: Enunciado del Problema 40: viga simplemente apoyada rectangular con altura h en los apoyos y 2h en el centro, bajo peso propio](imagen/fig23.png)

**Datos.** Viga simplemente apoyada de luz $L$ y sección rectangular de ancho $b$ constante. La altura crece linealmente de $h$ en los apoyos a $2h$ en el centro del claro ($x = L/2$). Material homogéneo de peso específico $\gamma$; la única carga es el peso propio: $q(x) = \gamma A_x$.

**Paso 1: esquema y coordenadas.** Origen en el apoyo izquierdo, $\alpha = x/L$. Por simetría se analiza $0 \le x \le L/2$ (Fig. 24).

**Paso 2: variación de la sección y carga por peso propio.**

$$h_x = h(1 + 2\alpha), \qquad A_x = bh(1 + 2\alpha), \qquad I_x = \frac{bh^3}{12}(1 + 2\alpha)^3, \qquad q(x) = \gamma bh(1 + 2\alpha)$$

**Paso 3: reacciones.** El peso total es el doble del peso del tramo izquierdo:

$$W = 2\int_0^{L/2} \gamma bh\left(1 + \frac{2\xi}{L}\right)d\xi = \frac{3}{2}\gamma bhL \implies R_A = R_B = \frac{W}{2} = \frac{3}{4}\gamma bhL$$

![Figura 24: Problema 40: (a) viga, coordenadas y corte en la sección x; (b) tramo izquierdo en equilibrio con peso propio; (c) sección transversal x-x](imagen/fig24.png)

**Paso 4: fuerzas internas.** Descomponiendo la carga trapezoidal del tramo $[0, x]$ en un rectángulo (intensidad $\gamma bh$, brazo $x/2$) y un triángulo (intensidad de $0$ a $2\gamma bh x/L$, brazo $x/3$):

$$V_x = R_A - \gamma bh\left(x + \frac{x^2}{L}\right) = \gamma bhL\left(\frac{3}{4} - \alpha - \alpha^2\right)$$

$$M_x = R_A x - \gamma bh\left(\frac{x^2}{2} + \frac{x^3}{3L}\right) = \gamma bhL^2\left(\frac{3}{4}\alpha - \frac{\alpha^2}{2} - \frac{\alpha^3}{3}\right), \qquad 0 \le \alpha \le \frac{1}{2}$$

En el centro ($x = L/2$), $M_{\max} = \frac{5}{24}\gamma bhL^2$.

**Paso 5: esfuerzo normal.** Con $c = h_x/2$:

$$\sigma_x = \frac{6M_x}{bh_x^2} = \frac{6\gamma L^2}{h} \cdot \frac{\frac{3}{4}\alpha - \frac{\alpha^2}{2} - \frac{\alpha^3}{3}}{(1 + 2\alpha)^2} \implies \sigma'(\alpha) = \frac{\sigma_x}{6\gamma L^2/h} = \frac{9\alpha - 6\alpha^2 - 4\alpha^3}{12(1 + 2\alpha)^2}$$

| $\alpha$ | $0$ | $0{,}10$ | $0{,}20$ | $0{,}25$ | $0{,}2665$ | $0{,}30$ | $0{,}40$ | $0{,}50$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $M/(\gamma bhL^2)$ | $0$ | $0{,}0697$ | $0{,}1273$ | $0{,}1510$ | $0{,}1581$ | $0{,}1710$ | $0{,}1987$ | $0{,}2083$ |
| $\sigma'$ | $0$ | $0{,}0484$ | $0{,}0650$ | $0{,}0671$ | $0{,}0673$ | $0{,}0668$ | $0{,}0613$ | $0{,}0521$ |
| $\sigma h/(\gamma L^2)$ | $0$ | $0{,}2903$ | $0{,}3898$ | $0{,}4028$ | $0{,}4035$ | $0{,}4008$ | $0{,}3679$ | $0{,}3125$ |

![Figura 25: Problema 40: perfil simétrico de esfuerzos por peso propio. Las secciones críticas están en alpha = 0,2665 y alpha = 0,7335](imagen/fig25.png)

**Paso 6: sección crítica.** Derivando $\sigma'(\alpha)$ e igualando a cero:

$$\frac{d\sigma'}{d\alpha} = \frac{9 - 30\alpha - 12\alpha^2 - 8\alpha^3}{12(1 + 2\alpha)^3} = 0 \implies 8\alpha^3 + 12\alpha^2 + 30\alpha - 9 = 0$$

Con $\alpha = t - \frac{1}{2}$ se reduce a $t^3 + 3t - \frac{11}{4} = 0$, cuya raíz real por Cardano es:

$$\alpha^* = \sqrt[3]{\frac{11 + \sqrt{185}}{8}} + \sqrt[3]{\frac{11 - \sqrt{185}}{8}} - \frac{1}{2} \approx 0{,}26653$$

Por simetría hay dos secciones críticas: $x_1 = \alpha^* L \approx 0{,}2665\,L$ y $x_2 = L - x_1 \approx 0{,}7335\,L$.

**Paso 7: valor del esfuerzo máximo y comparación.**

$$\sigma'(\alpha^*) \approx 0{,}06725 \implies \sigma_{\max} = \frac{6\gamma L^2}{h} \cdot 0{,}06725 \approx 0{,}4035\,\frac{\gamma L^2}{h} = 0{,}4035\,\frac{\rho g L^2}{h}$$

En el centro del claro el esfuerzo es $0{,}3125\,\gamma L^2/h$ (el máximo es $1{,}29$ veces mayor). Frente a una viga prismática de altura constante $2h$ ($\sigma_{\text{ref}} = \frac{3}{8}\gamma L^2/h$), la razón es $\sigma_{\max}/\sigma_{\text{ref}} \approx 1{,}08$.

**Resultados del Problema 40:**
* Secciones críticas: $x \approx 0{,}2665\,L$ y $x \approx 0{,}7335\,L$ (no en el centro).
* Esfuerzo normal máximo: $\sigma_{\max} \approx 0{,}4035\,\gamma L^2/h$ ($1{,}29$ veces el del centro; $1{,}08$ veces el de la viga prismática de altura $2h$).
* Momento máximo: $\frac{5}{24}\gamma bhL^2$ en $x = L/2$.

---

## 8. Problema 41: voladizo de sección triangular con peso propio

**Enunciado.** Determine las deflexiones de los extremos libres de las vigas debido a su peso propio. Se supone que el peso de las vigas $Q$, $t$, $E$ e $I_{\max}$ son conocidos.

![Figura 26: Enunciado del Problema 41: voladizo de espesor t constante con cara frontal triangular, cargado por su peso propio](imagen/fig26.png)

**Datos.** Voladizo de espesor $t$ constante y cara frontal triangular: altura $h$ en el empotramiento ($x = 0$) que decrece linealmente a cero en el extremo libre ($x = L$). Sección rectangular $t \times h_x$, peso total $Q$ e inercia en el empotramiento $I_{\max} = th^3/12$.

**Paso 1 y 2: variación de la sección ($\alpha = x/L$).**

$$h_x = h(1 - \alpha), \qquad A_x = th(1 - \alpha), \qquad I_x = \frac{th_x^3}{12} = I_{\max}(1 - \alpha)^3$$

**Paso 3: carga por peso propio.** Como $Q = \gamma thL/2$, resulta $\gamma th = 2Q/L$:

$$q(x) = \gamma A_x = \frac{2Q}{L}(1 - \alpha)$$

![Figura 27: Problema 41: (a) viga, coordenadas y corte en la sección x; (b) tramo libre en equilibrio; (c) sección rectangular x-x](imagen/fig27.png)

**Paso 4: fuerzas internas.** Sobre el tramo libre $[x, L]$ actúa un triángulo de intensidad $q(x)$ en el corte y cero en el extremo, con resultante $\frac{1}{2}q(x)(L - x) = Q(1 - \alpha)^2$ y brazo $(L - x)/3 = L(1 - \alpha)/3$:

$$V_x = Q(1 - \alpha)^2, \qquad M_x = \frac{QL}{3}(1 - \alpha)^3, \qquad M_{\max} = \frac{QL}{3}\text{ (en el empotramiento)}$$

**Paso 5: curvatura constante.** Al dividir el momento entre la rigidez, los factores $(1 - \alpha)^3$ se cancelan:

$$\frac{M_x}{EI_x} = \frac{\frac{QL}{3}(1 - \alpha)^3}{EI_{\max}(1 - \alpha)^3} = \frac{QL}{3EI_{\max}} = \text{constante}$$

La elástica es un arco de círculo de curvatura constante $\kappa_0 = QL/(3EI_{\max})$.

**Paso 6 y 7: giro y deflexión del extremo libre.**

$$\theta = \int_0^L \frac{QL}{3EI_{\max}}\,dx = \frac{QL^2}{3EI_{\max}}\text{ [rad]}$$

$$\delta = \int_0^L (L - x)\frac{QL}{3EI_{\max}}\,dx = \frac{QL}{3EI_{\max}} \cdot \frac{L^2}{2} = \frac{QL^3}{6EI_{\max}}$$

**Paso 8: comparación con una viga prismática.** Frente a una viga prismática de inercia $I_{\max}$ y mismo peso $Q$ uniforme ($\delta_{\text{ref}} = QL^3/(8EI_{\max})$, $\theta_{\text{ref}} = QL^2/(6EI_{\max})$):

$$\frac{\delta}{\delta_{\text{ref}}} = \frac{8}{6} = \frac{4}{3} \approx 1{,}33, \qquad \frac{\theta}{\theta_{\text{ref}}} = \frac{6}{3} = 2$$

| $\alpha$ | $0$ | $0{,}25$ | $0{,}50$ | $0{,}75$ | $1{,}00$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $M/M_{\max} = I/I_{\max} = (1-\alpha)^3$ | $1$ | $0{,}4219$ | $0{,}1250$ | $0{,}0156$ | $0$ |
| $\kappa/\kappa_0$ | $1$ | $1$ | $1$ | $1$ | $1$ |
| $\theta/\theta_{\max} = \alpha$ | $0$ | $0{,}25$ | $0{,}50$ | $0{,}75$ | $1$ |
| $w/\delta = \alpha^2$ | $0$ | $0{,}0625$ | $0{,}25$ | $0{,}5625$ | $1$ |

![Figura 28: Problema 41: momento e inercia normalizados, curvatura constante y elástica resultante](imagen/fig28.png)

**Resultados del Problema 41:**
* Deflexión del extremo libre: $\delta = \frac{QL^3}{6EI_{\max}}$ ($\delta/\delta_{\text{ref}} = 4/3 \approx 1{,}33$).
* Giro del extremo libre: $\theta = \frac{QL^2}{3EI_{\max}}$ ($\theta/\theta_{\text{ref}} = 2$).
* Curvatura: constante, $M/EI = \frac{QL}{3EI_{\max}}$. Esfuerzo adicional máximo: $\sigma_{\max} = 2QL/(th^2)$ en el empotramiento.

---

## 9. Problema 42: voladizo troncocónico con peso propio

**Enunciado.** Determine las deflexiones de los extremos libres de las vigas debido a su peso propio. Se supone que el peso de las vigas $Q$, $t$ (longitud $L$), $E$ e $I_{\max}$ son conocidos.

![Figura 29: Enunciado del Problema 42: voladizo troncocónico de diámetro 2d en el empotramiento y d en el extremo libre, bajo peso propio Q](imagen/fig29.png)

**Datos.** Voladizo de sección circular maciza de longitud $L$, diámetro $2d$ en el empotramiento ($x = 0$) y $d$ en el extremo libre ($x = L$), peso total $Q$ e inercia máxima $I_{\max} = \pi(2d)^4/64 = \pi d^4/4$.

**Paso 1 y 2: variación de la sección ($\alpha = x/L$).**

$$d_x = d(2 - \alpha), \qquad A_x = \frac{\pi}{4}d^2(2 - \alpha)^2, \qquad I_x = \frac{\pi}{64}d^4(2 - \alpha)^4 = I_{\max}\frac{(2 - \alpha)^4}{16}$$

**Paso 3: carga por peso propio.** El peso total fija la constante:

$$Q = \gamma\frac{\pi}{4}d^2 L \int_0^1 (2 - \alpha)^2\,d\alpha = \gamma\frac{\pi}{4}d^2 L \cdot \frac{7}{3} \implies q(x) = \frac{3Q}{7L}(2 - \alpha)^2$$

![Figura 30: Problema 42: (a) viga, coordenadas y corte en la sección x; (b) tramo libre en equilibrio; (c) sección transversal x-x](imagen/fig30.png)

**Paso 4: fuerzas internas.** Integrando sobre el tramo libre $[x, L]$ con $w = 2 - s$ y $c = 2 - \alpha$:

$$V_x = \frac{3Q}{7}\int_\alpha^1 (2 - s)^2\,ds = \frac{Q}{7}\left[(2 - \alpha)^3 - 1\right]$$

$$M_x = \frac{3QL}{7}\int_\alpha^1 (2 - s)^2(s - \alpha)\,ds = \frac{QL}{28}(c^4 - 4c + 3) = \frac{QL}{28}(1 - \alpha)^2(\alpha^2 - 6\alpha + 11)$$

En el empotramiento ($\alpha = 0$): $M_{\max} = \frac{11QL}{28}$.

**Paso 5: curvatura.**

$$\frac{M_x}{EI_x} = \frac{4QL}{7EI_{\max}} \cdot \frac{(1 - \alpha)^2(\alpha^2 - 6\alpha + 11)}{(2 - \alpha)^4}$$

**Paso 6: giro del extremo libre.** Con $c = 2 - u$ y límites invertidos de $1$ a $2$:

$$\theta = \frac{4QL^2}{7EI_{\max}}\int_1^2 \frac{c^4 - 4c + 3}{c^4}\,dc = \frac{4QL^2}{7EI_{\max}}\left[c + \frac{2}{c^2} - \frac{1}{c^3}\right]_1^2 = \frac{4QL^2}{7EI_{\max}} \cdot \frac{3}{8} = \frac{3QL^2}{14EI_{\max}}\text{ [rad]}$$

**Paso 7: deflexión del extremo libre.** Con el brazo $L - x = L(c - 1)$:

$$\delta = \frac{4QL^3}{7EI_{\max}}\int_1^2 \frac{(c - 1)(c^4 - 4c + 3)}{c^4}\,dc = \frac{4QL^3}{7EI_{\max}}\int_1^2 \left(c - 1 - \frac{4}{c^2} + \frac{7}{c^3} - \frac{3}{c^4}\right)dc = \frac{4QL^3}{7EI_{\max}} \cdot \frac{1}{4} = \frac{QL^3}{7EI_{\max}}$$

**Paso 8: comparación con una viga prismática.** Cilindro de diámetro $2d$ con el mismo peso $Q$ uniforme:

$$\frac{\delta}{\delta_{\text{ref}}} = \frac{8}{7} \approx 1{,}14, \qquad \frac{\theta}{\theta_{\text{ref}}} = \frac{9}{7} \approx 1{,}29$$

| $\alpha$ | $0$ | $0{,}25$ | $0{,}50$ | $0{,}75$ | $1{,}00$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $M/M_{\max} = (1-\alpha)^2(\alpha^2 - 6\alpha + 11)/11$ | $1$ | $0{,}4890$ | $0{,}1875$ | $0{,}0401$ | $0$ |
| $I/I_{\max} = (2-\alpha)^4/16$ | $1$ | $0{,}5862$ | $0{,}3164$ | $0{,}1526$ | $0{,}0625$ |
| $(M/EI)/\frac{4QL}{7EI_{\max}}$ | $0{,}6875$ | $0{,}5735$ | $0{,}4074$ | $0{,}1808$ | $0$ |

![Figura 31: Problema 42: momento flector, inercia y curvatura normalizados](imagen/fig31.png)

**Resultados del Problema 42:**
* Deflexión del extremo libre: $\delta = \frac{QL^3}{7EI_{\max}}$ ($\delta/\delta_{\text{ref}} = 8/7 \approx 1{,}14$).
* Giro del extremo libre: $\theta = \frac{3QL^2}{14EI_{\max}}$ ($\theta/\theta_{\text{ref}} = 9/7 \approx 1{,}29$).
* Momento máximo: $M_{\max} = \frac{11QL}{28}$ en el empotramiento.

---

## 10. Problema 43: viga simplemente apoyada con inercia escalonada

**Enunciado.** Calcule el giro en los apoyos de la viga mostrada a continuación; además, encuentre la máxima deflexión de la viga e indique la posición donde ocurre esta.

![Figura 32: Enunciado del Problema 43: viga simplemente apoyada de luz 4a con cargas P, 2P y P en B, C y D, y rigidez EI y 3EI por tramos](imagen/fig32.png)

**Datos.** Viga simplemente apoyada de luz $4a$, apoyos $A$ ($x = 0$) y $E$ ($x = 4a$). Cargas: $P$ en $B$ ($x = a$), $2P$ en $C$ ($x = 2a$) y $P$ en $D$ ($x = 3a$). Rigidez $EI$ en $AB$ y $DE$, y $3EI$ en $BD$. Por simetría, se integra en $0 \le x \le 2a$.

**Paso 1 y 2: reacciones y fuerzas internas.** Reacciones $R_A = R_E = 2P$ (Fig. 33).
* **Tramo $AB$ ($0 \le x \le a$):** $V = 2P$, $M = 2Px$ ($M_B = 2Pa$).
* **Tramo $BC$ ($a \le x \le 2a$):** $V = 2P - P = P$, $M = 2Px - P(x - a) = P(x + a)$ ($M_C = 3Pa$).

![Figura 33: Problema 43: (a) tramo izquierdo en equilibrio en AB; (b) tramo izquierdo en equilibrio en BC](imagen/fig33.png)

**Paso 3: diagrama $M/EI$.**

| Tramo | Rigidez | $M/EI$ |
| :--- | :---: | :---: |
| $AB$ ($0 \le x \le a$) | $EI$ | $2Px/EI$ |
| $BC$ ($a \le x \le 2a$) | $3EI$ | $P(x + a)/(3EI)$ |

En $B$ el diagrama salta de $(M/EI)_{B^-} = \frac{2Pa}{EI}$ a $(M/EI)_{B^+} = \frac{2Pa}{3EI}$; en el centro vale $(M/EI)_C = \frac{Pa}{EI}$.

![Figura 34: Problema 43: diagramas de cortante, momento flector y momento reducido](imagen/fig34.png)

**Paso 4: giro en los apoyos.** Por simetría, $\theta_C = 0$, así que $|\theta_A|$ es el área de $M/EI$ entre $A$ y $C$:

$$|\theta_A| = \int_0^a \frac{2Px}{EI}\,dx + \int_a^{2a} \frac{P(x + a)}{3EI}\,dx = \frac{Pa^2}{EI} + \frac{5Pa^2}{6EI} = \frac{11Pa^2}{6EI}$$

En $E$ el giro tiene la misma magnitud y sentido contrario ($\vert{}\theta_E\vert{} = \frac{11Pa^2}{6EI}$); en $B$ y $D$ vale $\frac{5Pa^2}{6EI}$.

**Paso 5: deflexión máxima y su posición.** Como $M > 0$ en toda la viga, $\theta$ se anula únicamente en el centro $C$ ($x = 2a$), donde ocurre la deflexión máxima:

$$\delta_C = \int_0^{2a} x\frac{M}{EI}\,dx = \int_0^a x \cdot \frac{2Px}{EI}\,dx + \int_a^{2a} x \cdot \frac{P(x + a)}{3EI}\,dx = \frac{2Pa^3}{3EI} + \frac{23Pa^3}{18EI} = \frac{35Pa^3}{18EI} \approx 1{,}944\,\frac{Pa^3}{EI}$$

![Figura 35: Problema 43: diagramas de giro y deflexión](imagen/fig35.png)

| Punto | $A$ | $B$ | $C$ | $D$, $E$ (simétricos) |
| :--- | :---: | :---: | :---: | :---: |
| $M/(Pa)$ | $0$ | $2$ | $3$ | $2$, $0$ |
| $M/EI$ ($Pa/EI$) | $0$ | $2$ ($B^-$), $2/3$ ($B^+$) | $1$ | $2/3$ ($D^-$), $2$ ($D^+$), $0$ |
| $\theta$ ($Pa^2/EI$) | $-11/6$ | $-5/6$ | $0$ | $5/6$, $11/6$ |
| $w$ ($Pa^3/EI$) | $0$ | $-3/2$ | $-35/18$ | $-3/2$, $0$ |

**Resultados del Problema 43:**
* Giro en los apoyos: $\vert{}\theta_A\vert{} = \vert{}\theta_E\vert{} = \frac{11Pa^2}{6EI}$ (en $B$ y $D$: $\frac{5Pa^2}{6EI}$).
* Deflexión máxima: $\delta_{\max} = \frac{35Pa^3}{18EI} \approx 1{,}944\,\frac{Pa^3}{EI}$, ubicada en $C$ ($x = 2a$, centro del claro).
* Momento máximo: $3Pa$ en $C$; deflexión en $B$ y $D$: $\frac{3Pa^3}{2EI}$.

---

## 11. Problema 44: viga simplemente apoyada de resistencia constante

**Enunciado.** La viga está hecha a partir de una placa que tiene un espesor constante $b$. Si está simplemente apoyada y soporta una carga uniforme $w$, determine la variación de su altura (profundidad) como función de $x$ de manera que mantenga un esfuerzo máximo de flexión constante $\sigma_{\text{adm}}$ a lo largo de toda su longitud.

![Figura 36: Enunciado del Problema 44: viga simplemente apoyada de espesor b constante y altura variable y(x) de resistencia constante](imagen/fig36.png)

**Datos.** Viga simplemente apoyada de luz $L$, espesor $b$ constante y altura $y(x)$ con $y(0) = h_0$ en el centro del claro ($x$ medido desde el centro). Carga uniforme $w$.

**Paso 1 y 2: reacciones y momento flector.** Con $R_A = R_B = wL/2$, cortando a distancia $x$ del centro y equilibrando el tramo derecho de longitud $L/2 - x$ (Fig. 37):

$$M(x) = \frac{wL}{2}\left(\frac{L}{2} - x\right) - \frac{w}{2}\left(\frac{L}{2} - x\right)^2 = \frac{w}{2}\left(\frac{L^2}{4} - x^2\right), \qquad -\frac{L}{2} \le x \le \frac{L}{2}$$

![Figura 37: Problema 44: (a) viga, coordenadas desde el centro y corte en la sección x; (b) tramo derecho en equilibrio; (c) sección rectangular x-x](imagen/fig37.png)

**Paso 3, 4 y 5: condición de resistencia constante.** Con $S = by^2/6$, se exige $\sigma(x) = \sigma_{\text{adm}}$:

$$\frac{6M(x)}{by^2} = \sigma_{\text{adm}} \implies y^2 = \frac{6M(x)}{b\sigma_{\text{adm}}} = \frac{3w(L^2/4 - x^2)}{b\sigma_{\text{adm}}}$$

En el centro ($x = 0$), $h_0^2 = \frac{3wL^2}{4b\sigma_{\text{adm}}} \implies h_0 = \frac{L}{2}\sqrt{\frac{3w}{b\sigma_{\text{adm}}}}$. Dividiendo $y^2$ entre $h_0^2$:

$$y(x) = h_0\sqrt{1 - \frac{4x^2}{L^2}}$$

**Paso 6, 7 y 8: forma semielíptica, ahorro y limitación por cortante.** La ecuación equivale a $(2x/L)^2 + (y/h_0)^2 = 1$: el perfil es una **semielipse** con ahorro de material de $1 - \pi/4 \approx 21{,}5\%$ respecto a una viga prismática de altura $h_0$. Para resistir el esfuerzo cortante en los apoyos ($V = wL/2$), se requiere una altura mínima:

$$y_{\min} = \frac{3V}{2b\tau_{\text{adm}}} = \frac{3wL}{4b\tau_{\text{adm}}}$$

| $2x/L$ | $0$ | $0{,}25$ | $0{,}50$ | $0{,}75$ | $0{,}90$ | $1{,}00$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| $y/h_0$ | $1$ | $0{,}968$ | $0{,}866$ | $0{,}661$ | $0{,}436$ | $0$ |
| $\sigma/\sigma_{\text{adm}}$ (prismática $h_0$) | $1$ | $0{,}938$ | $0{,}750$ | $0{,}438$ | $0{,}190$ | $0$ |

![Figura 38: Problema 44: perfil semielíptico de altura y comparación de esfuerzos](imagen/fig38.png)

**Resultados del Problema 44:**
* Perfil de altura: $y(x) = h_0\sqrt{1 - 4x^2/L^2}$ (semielipse, con $x$ medido desde el centro).
* Altura en el centro: $h_0 = \frac{L}{2}\sqrt{\frac{3w}{b\sigma_{\text{adm}}}}$; altura mínima por cortante en los apoyos: $y_{\min} = \frac{3wL}{4b\tau_{\text{adm}}}$.
* Ahorro de material: $\approx 21{,}5\%$ frente a la viga prismática de altura $h_0$.

---

## 12. Problema 45: voladizo de resistencia constante

**Enunciado.** Determine la altura $h$ de la viga en voladizo de sección rectangular y ancho constante $b$, en función de $h_0$, $L$ y $x$, de modo que el esfuerzo normal máximo en la viga sea constante a lo largo de toda su longitud.

![Figura 39: Enunciado del Problema 45: voladizo rectangular de ancho b constante, altura h0 en el empotramiento y carga uniforme w](imagen/fig39.png)

**Datos.** Voladizo de longitud $L$, sección rectangular de ancho $b$ constante y altura $h(x)$, con $h(L) = h_0$ en el empotramiento ($x$ medido desde el extremo libre). Carga uniforme $w$ en toda la longitud.

**Paso 1 y 2: fuerzas internas.** Cortando a distancia $x$ del extremo libre (Fig. 40):

$$V(x) = wx, \qquad M(x) = wx \cdot \frac{x}{2} = \frac{wx^2}{2}$$

![Figura 40: Problema 45: (a) viga, cargas y corte en la sección x desde el extremo libre; (b) tramo libre en equilibrio; (c) sección rectangular x-x](imagen/fig40.png)

**Paso 3, 4 y 5: condición de resistencia constante.** Exigiendo $\sigma(x) = \frac{6M(x)}{bh^2} = \sigma_{\text{adm}}$:

$$\frac{3wx^2}{bh^2} = \sigma_{\text{adm}} \implies h^2 = \frac{3wx^2}{b\sigma_{\text{adm}}}$$

En el empotramiento ($x = L$), $h_0^2 = \frac{3wL^2}{b\sigma_{\text{adm}}} \implies h_0 = L\sqrt{\frac{3w}{b\sigma_{\text{adm}}}}$. Dividiendo $h^2$ entre $h_0^2$:

$$h(x) = h_0\frac{x}{L}$$

**Paso 6 y 7: perfil triangular, ahorro y esfuerzo cortante.** La altura crece linealmente desde la punta hasta el empotramiento (perfil triangular), logrando un **ahorro de material de $50\%$** frente a la viga prismática de altura $h_0$. Además, el esfuerzo cortante máximo resulta constante en toda la viga:

$$\tau_{\max} = \frac{3V}{2bh} = \frac{3wx}{2b(h_0 x/L)} = \frac{3wL}{2bh_0}$$

| $x/L$ | $0$ | $0{,}25$ | $0{,}50$ | $0{,}75$ | $1{,}00$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $h/h_0$ | $0$ | $0{,}25$ | $0{,}50$ | $0{,}75$ | $1$ |
| $\sigma/\sigma_{\text{adm}}$ (prismática $h_0$) | $0$ | $0{,}0625$ | $0{,}25$ | $0{,}5625$ | $1$ |

![Figura 41: Problema 45: perfil lineal de altura y comparación de esfuerzos](imagen/fig41.png)

**Resultados del Problema 45:**
* Perfil de altura: $h(x) = h_0\frac{x}{L}$ con $x$ medida desde el extremo libre (perfil triangular).
* Altura en el empotramiento: $h_0 = L\sqrt{\frac{3w}{b\sigma_{\text{adm}}}}$.
* Esfuerzo cortante máximo: $\tau_{\max} = \frac{3wL}{2bh_0}$ (constante en toda la viga). Ahorro de material: $50\%$.

---

## 13. Resumen comparativo de los Problemas 35 a 45

| Problema | Magnitud | Valor exacto / numérico | Razón u observación |
| :---: | :--- | :---: | :--- |
| **35** | Sección de $\sigma_{\max}$ | $x = \frac{3}{4}L$ | Desplazada hacia el extremo libre |
| **35** | $\sigma_{\max}$ | $\frac{64PL}{27\pi d^3}$ | $2$ veces la viga constante |
| **35** | $\delta_{\max}$ | $0{,}2515\,\frac{PL^3}{Ed^4}$ | $3$ veces la viga constante |
| **35** | $\theta$ | $0{,}6287\,\frac{PL^2}{Ed^4}$ | $5$ veces la viga constante |
| **36** | Sección de $\sigma_{\max}$ | $x = 0{,}4L$ | Interior del tramo |
| **36** | $\sigma_{\max}$ | $\frac{27qL^2}{11bh^2}$ | $1{,}05$ veces |
| **36** | $\delta_{\max}$ | $1{,}041\,\frac{qL^4}{Ebh^3}$ | $2{,}08$ veces |
| **36** | $\theta$ | $2{,}157\,\frac{qL^3}{Ebh^3}$ | $2{,}91$ veces |
| **37** | Sección de $\sigma_{\max}$ | $x = L/3$ | Interior del tramo |
| **37** | $\sigma_{\max}$ | $0{,}1386\,\frac{qL^2}{d^3}$ | $1{,}10$ veces |
| **37** | $\delta_{\max}$ | $0{,}05486\,\frac{qL^4}{Ed^4}$ | $2{,}38$ veces |
| **37** | $\theta$ | $0{,}1022\,\frac{qL^3}{Ed^4}$ | $3{,}25$ veces |
| **38** | Secciones de $\sigma_{\max}$ | $x = L/4,\, 3L/4$ | Simétricas respecto al centro |
| **38** | $\sigma_{\max}$ | $0{,}2500\,\frac{qL^2}{bh^2}$ | $1{,}33$ veces |
| **38** | $\delta_{\max}$ | $0{,}03403\,\frac{qL^4}{Ebh^3}$ | $1{,}74$ veces |
| **38** | $\theta_{\max}$ | $0{,}1364\,\frac{qL^3}{Ebh^3}$ | $2{,}18$ veces |
| **39** | Secciones de $\sigma_{\max}$ | $x = L/4,\, 3L/4$ | Simétricas respecto al centro |
| **39** | $\sigma_{\max}$ | $0{,}3773\,\frac{PL}{d^3}$ | $1{,}19$ veces |
| **39** | $\delta_{\max}$ | $0{,}05305\,\frac{PL^3}{Ed^4}$ | $2{,}00$ veces |
| **39** | $\theta_{\max}$ | $0{,}2122\,\frac{PL^2}{Ed^4}$ | $2{,}67$ veces |
| **40** | Secciones críticas | $x \approx 0{,}2665L,\, 0{,}7335L$ | No coincide con $M_{\max}$ en el centro |
| **40** | $\sigma_{\max}$ | $0{,}4035\,\frac{\gamma L^2}{h}$ | $1{,}08$ (viga prismática $2h$) |
| **41** | $\delta$ (extremo libre) | $\frac{QL^3}{6EI_{\max}}$ | $1{,}33$ veces |
| **41** | $\theta$ (extremo libre) | $\frac{QL^2}{3EI_{\max}}$ | $2$ veces (curvatura constante) |
| **42** | $\delta$ (extremo libre) | $\frac{QL^3}{7EI_{\max}}$ | $1{,}14$ veces |
| **42** | $\theta$ (extremo libre) | $\frac{3QL^2}{14EI_{\max}}$ | $1{,}29$ veces |
| **43** | $\theta_A = \theta_E$ | $\frac{11Pa^2}{6EI}$ | Entre cotas $7/6$ y $7/2$ |
| **43** | $\delta_{\max}$ (en $C$) | $\frac{35Pa^3}{18EI}$ | Entre cotas $3/2$ y $9/2$ |
| **44** | Perfil $y(x)$ | $h_0\sqrt{1 - 4x^2/L^2}$ | Semielipse (ahorro de $21{,}5\%$) |
| **44** | Altura central $h_0$ | $\frac{L}{2}\sqrt{\frac{3w}{b\sigma_{\text{adm}}}}$ | $y_{\min} = \frac{3wL}{4b\tau_{\text{adm}}}$ por cortante |
| **45** | Perfil $h(x)$ | $h_0 x/L$ | Triángulo (ahorro de $50\%$) |
| **45** | Altura empotramiento $h_0$ | $L\sqrt{\frac{3w}{b\sigma_{\text{adm}}}}$ | $\tau = \frac{3wL}{2bh_0}$ constante |

---

## Apéndice A: Tabla completa del ejemplo numérico ($n = 40$ tramos, $\Delta x = 0{,}125\text{ m}$)

Columnas en unidades originales: $x$ en $\text{m}$, $q$ en $\text{kN/m}$, $V$ en $\text{kN}$, $M$ en $\text{kN}\cdot\text{m}$, $h$ en $\text{m}$, $I$ en $\text{m}^4$; $M/EI$, $\theta'$, $w'$, $\theta$ y $w$ en unidades mixtas (multiplicar por $10^3$ para obtener $\text{rad}$ y $\text{m}$).

| $x/L$ | $x$ | $q$ | $V$ | $M$ | $h$ | $I$ | $M/EI$ | $\theta'$ | $w'$ | $\theta$ | $w$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $0{,}000$ | $0{,}000$ | $0{,}000$ | $16{,}6719$ | $0{,}0000$ | $0{,}2000$ | $0{,}000167$ | $0{,}000\text{E+}00$ | $0{,}000\text{E+}00$ | $0{,}000\text{E+}00$ | $-4{,}058\text{E-}07$ | $0{,}000\text{E+}00$ |
| $0{,}025$ | $0{,}125$ | $0{,}500$ | $16{,}6406$ | $2{,}0820$ | $0{,}2075$ | $0{,}000186$ | $5{,}593\text{E-}08$ | $3{,}496\text{E-}09$ | $2{,}185\text{E-}10$ | $-4{,}023\text{E-}07$ | $-5{,}050\text{E-}08$ |
| $0{,}050$ | $0{,}250$ | $1{,}000$ | $16{,}5469$ | $4{,}1562$ | $0{,}2150$ | $0{,}000207$ | $1{,}004\text{E-}07$ | $1{,}326\text{E-}08$ | $1{,}266\text{E-}09$ | $-3{,}925\text{E-}07$ | $-1{,}002\text{E-}07$ |
| $0{,}075$ | $0{,}375$ | $1{,}500$ | $16{,}3906$ | $6{,}2148$ | $0{,}2225$ | $0{,}000229$ | $1{,}354\text{E-}07$ | $2{,}800\text{E-}08$ | $3{,}845\text{E-}09$ | $-3{,}778\text{E-}07$ | $-1{,}483\text{E-}07$ |
| $0{,}100$ | $0{,}500$ | $2{,}000$ | $16{,}1719$ | $8{,}2500$ | $0{,}2300$ | $0{,}000253$ | $1{,}627\text{E-}07$ | $4{,}663\text{E-}08$ | $8{,}510\text{E-}09$ | $-3{,}591\text{E-}07$ | $-1{,}944\text{E-}07$ |
| $0{,}125$ | $0{,}625$ | $2{,}500$ | $15{,}8906$ | $10{,}2539$ | $0{,}2375$