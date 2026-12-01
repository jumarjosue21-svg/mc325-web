<a id="criterio-esfuerzo-cortante"></a>
## Criterio del esfuerzo cortante máximo (Tresca)

La fluencia se alcanza cuando el esfuerzo cortante máximo del estado de esfuerzos iguala al correspondiente a la fluencia en un ensayo uniaxial de tensión.

Se adoptan los esfuerzos principales en orden descendente:

$$
\sigma_1\geq\sigma_2\geq\sigma_3
$$

Los esfuerzos principales de un estado plano se obtienen mediante las siguientes expresiones:

$$
\sigma_{1,2}=\frac{\sigma_x+\sigma_y}{2}\pm\sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}
$$

Para calcular el cortante máximo absoluto, se incluye el principal fuera del plano, igual a cero, y se ordenan los tres esfuerzos. De las diferencias entre esfuerzos principales:

$$
\tau_{\max}=\frac{\sigma_1-\sigma_3}{2}
$$

En el ensayo uniaxial de fluencia, el cortante máximo es $S_y/2$. Igualando las expresiones se obtiene la frontera de Tresca:

$$
\frac{\sigma_1-\sigma_3}{2}=\frac{S_y}{2}
$$

$$
\boxed{\sigma_1-\sigma_3=S_y}
$$

<figure style="margin:24px auto;text-align:center;color:inherit;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1050 630" width="100%" style="display:block;width:100%;height:auto;margin:auto;font-family:Times New Roman,Times,serif;color:inherit" fill="currentColor"><path d="M230 330L900 330" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M540 25L540 600" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M300 70L300 600" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="7 6"/><path d="M780 70L780 600" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="7 6"/><path d="M255 90L820 90" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="7 6"/><path d="M255 570L820 570" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="7 6"/><text x="520" y="23" font-size="27" text-anchor="end">σ<tspan baseline-shift="sub" font-size="70%">B</tspan></text><text x="920" y="353" font-size="27" >σ<tspan baseline-shift="sub" font-size="70%">A</tspan></text><text x="521" y="77" font-size="25" text-anchor="end">σ<tspan baseline-shift="sub" font-size="70%">y</tspan></text><text x="521" y="555" font-size="25" text-anchor="end">−σ<tspan baseline-shift="sub" font-size="70%">y</tspan></text><text x="290" y="359" font-size="25" text-anchor="end">−σ<tspan baseline-shift="sub" font-size="70%">y</tspan></text><text x="790" y="359" font-size="25" >σ<tspan baseline-shift="sub" font-size="70%">y</tspan></text><text x="20" y="105" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">B</tspan> &gt; 0</text><path d="M102 99L135 99" stroke="#c95b4b" fill="none" stroke-width="1.5"/><polygon points="135.00,99.00 126.90,102.91 126.90,95.09" fill="#c95b4b"/><text x="142" y="105" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">1</tspan></text><text x="20" y="135" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">C</tspan> = 0</text><text x="20" y="165" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">A</tspan> &lt; 0</text><path d="M102 159L135 159" stroke="#c95b4b" fill="none" stroke-width="1.5"/><polygon points="135.00,159.00 126.90,162.91 126.90,155.09" fill="#c95b4b"/><text x="142" y="165" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">3</tspan></text><path d="M28 235L192 235" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M97.5 180L97.5 290" fill="none" stroke="currentColor" stroke-width="1.5" /><text x="90.5" y="178" font-size="12" >τ</text><text x="195" y="239" font-size="12" >σ</text><circle cx="110.0" cy="235" r="52.5" fill="none" stroke="#c95b4b"/><circle cx="77.5" cy="235" r="20.0" fill="none" stroke="currentColor"/><circle cx="130.0" cy="235" r="32.5" fill="none" stroke="currentColor"/><text x="57.5" y="248" font-size="10" text-anchor="middle">A</text><text x="97.5" y="248" font-size="10" text-anchor="middle">C</text><text x="162.5" y="248" font-size="10" text-anchor="middle">B</text><text x="835" y="105" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">A</tspan> &gt; 0</text><text x="835" y="135" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">B</tspan> &gt; 0</text><path d="M917 129L950 129" stroke="#c95b4b" fill="none" stroke-width="1.5"/><polygon points="950.00,129.00 941.90,132.91 941.90,125.09" fill="#c95b4b"/><text x="957" y="135" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">1</tspan></text><text x="835" y="165" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">C</tspan> = 0</text><path d="M917 159L950 159" stroke="#c95b4b" fill="none" stroke-width="1.5"/><polygon points="950.00,159.00 941.90,162.91 941.90,155.09" fill="#c95b4b"/><text x="957" y="165" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">3</tspan></text><path d="M916 99h10v30h-10" fill="none" stroke="currentColor" stroke-width="2.5" style="stroke:#c95b4b"/><path d="M843 235L1007 235" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M877.5 180L877.5 290" fill="none" stroke="currentColor" stroke-width="1.5" /><text x="870.5" y="178" font-size="12" >τ</text><text x="1010" y="239" font-size="12" >σ</text><circle cx="925.0" cy="235" r="47.5" fill="none" stroke="#c95b4b"/><circle cx="896.5" cy="235" r="19.0" fill="none" stroke="currentColor"/><circle cx="944.0" cy="235" r="28.5" fill="none" stroke="currentColor"/><text x="877.5" y="248" font-size="10" text-anchor="middle">C</text><text x="915.5" y="248" font-size="10" text-anchor="middle">A o B</text><text x="972.5" y="248" font-size="10" text-anchor="middle">A o B</text><text x="20" y="370" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">C</tspan> = 0</text><path d="M102 364L135 364" stroke="#c95b4b" fill="none" stroke-width="1.5"/><polygon points="135.00,364.00 126.90,367.91 126.90,360.09" fill="#c95b4b"/><text x="142" y="370" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">1</tspan></text><text x="20" y="400" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">A</tspan> &lt; 0</text><text x="20" y="430" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">B</tspan> &lt; 0</text><path d="M102 424L135 424" stroke="#c95b4b" fill="none" stroke-width="1.5"/><polygon points="135.00,424.00 126.90,427.91 126.90,420.09" fill="#c95b4b"/><text x="142" y="430" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">3</tspan></text><path d="M101 394h10v30h-10" fill="none" stroke="currentColor" stroke-width="2.5" style="stroke:#c95b4b"/><path d="M28 500L192 500" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M157.5 445L157.5 555" fill="none" stroke="currentColor" stroke-width="1.5" /><text x="150.5" y="443" font-size="12" >τ</text><text x="195" y="504" font-size="12" >σ</text><circle cx="110.0" cy="500" r="47.5" fill="none" stroke="#c95b4b"/><circle cx="81.5" cy="500" r="19.0" fill="none" stroke="currentColor"/><circle cx="129.0" cy="500" r="28.5" fill="none" stroke="currentColor"/><text x="62.5" y="513" font-size="10" text-anchor="middle">A o B</text><text x="100.5" y="513" font-size="10" text-anchor="middle">A o B</text><text x="157.5" y="513" font-size="10" text-anchor="middle">C</text><text x="835" y="370" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">A</tspan> &gt; 0</text><path d="M917 364L950 364" stroke="#c95b4b" fill="none" stroke-width="1.5"/><polygon points="950.00,364.00 941.90,367.91 941.90,360.09" fill="#c95b4b"/><text x="957" y="370" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">1</tspan></text><text x="835" y="400" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">C</tspan> = 0</text><text x="835" y="430" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">B</tspan> &lt; 0</text><path d="M917 424L950 424" stroke="#c95b4b" fill="none" stroke-width="1.5"/><polygon points="950.00,424.00 941.90,427.91 941.90,420.09" fill="#c95b4b"/><text x="957" y="430" font-size="22" >σ<tspan baseline-shift="sub" font-size="70%">3</tspan></text><path d="M843 500L1007 500" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M911.5 445L911.5 555" fill="none" stroke="currentColor" stroke-width="1.5" /><text x="904.5" y="443" font-size="12" >τ</text><text x="1010" y="504" font-size="12" >σ</text><circle cx="925.0" cy="500" r="51.5" fill="none" stroke="#c95b4b"/><circle cx="892.5" cy="500" r="19.0" fill="none" stroke="currentColor"/><circle cx="944.0" cy="500" r="32.5" fill="none" stroke="currentColor"/><text x="873.5" y="513" font-size="10" text-anchor="middle">B</text><text x="911.5" y="513" font-size="10" text-anchor="middle">C</text><text x="976.5" y="513" font-size="10" text-anchor="middle">A</text></svg><figcaption style="margin-top:12px;font-size:.95em;font-style:italic;color:inherit;">Orden de los esfuerzos principales y círculos de Mohr para los cuatro cuadrantes.</figcaption></figure>


<figure style="margin:24px auto;text-align:center;color:inherit;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 715" width="100%" style="display:block;width:100%;height:auto;margin:auto;font-family:Times New Roman,Times,serif;color:inherit" fill="currentColor"><polygon points="370,110 615,110 615,355 370,600 125,600 125,355" fill="currentColor" fill-opacity=".10" stroke="currentColor" stroke-width="2.4"/><path d="M50 355L745 355" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M370 30L370 670" fill="none" stroke="currentColor" stroke-width="1.5" /><text font-style="italic" font-family="Times New Roman, Times, serif" style="font-family:Times New Roman,Times,serif !important;" x="380" y="24" font-size="23" >σ<tspan baseline-shift="sub" font-size="70%">B</tspan></text><text font-style="italic" font-family="Times New Roman, Times, serif" style="font-family:Times New Roman,Times,serif !important;" x="750" y="362" font-size="23" >σ<tspan baseline-shift="sub" font-size="70%">A</tspan></text><text font-style="italic" font-family="Times New Roman, Times, serif" style="font-family:Times New Roman,Times,serif !important;" x="355" y="102" font-size="22" text-anchor="end">S<tspan baseline-shift="sub" font-size="70%">y</tspan></text><text font-style="italic" font-family="Times New Roman, Times, serif" style="font-family:Times New Roman,Times,serif !important;" x="615" y="385" font-size="22" >S<tspan baseline-shift="sub" font-size="70%">y</tspan></text><text font-style="italic" font-family="Times New Roman, Times, serif" style="font-family:Times New Roman,Times,serif !important;" x="112" y="385" font-size="22" text-anchor="end">−S<tspan baseline-shift="sub" font-size="70%">y</tspan></text><text font-style="italic" font-family="Times New Roman, Times, serif" style="font-family:Times New Roman,Times,serif !important;" x="380" y="625" font-size="22" >−S<tspan baseline-shift="sub" font-size="70%">y</tspan></text><text font-style="italic" font-family="Times New Roman, Times, serif" style="font-family:Times New Roman,Times,serif !important;" x="345" y="350" font-size="22" >O</text><path d="M370 355L685 198" fill="none" stroke="currentColor" stroke-width="1.5" /><circle cx="541.5" cy="269.25" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="615" cy="232.5" r="9" fill="none" stroke="currentColor" stroke-width="2"/><text font-style="italic" font-family="Times New Roman, Times, serif" style="font-family:Times New Roman,Times,serif !important;" x="526.5" y="255.25" font-size="21" >a</text><text font-style="italic" font-family="Times New Roman, Times, serif" style="font-family:Times New Roman,Times,serif !important;" x="600" y="218.5" font-size="21" >b</text><text font-family="Times New Roman, Times, serif" style="font-family:Times New Roman,Times,serif !important;" x="670" y="80" font-size="22" >Caso 1</text><path d="M665 86L618 143" stroke="currentColor" fill="none" stroke-width="1.5"/><polygon points="618.00,143.00 620.14,134.26 626.18,139.24" fill="currentColor"/><text font-family="Times New Roman, Times, serif" style="font-family:Times New Roman,Times,serif !important;" x="675" y="270" font-size="22" >Línea de carga</text><path d="M670 258L646 218" stroke="currentColor" fill="none" stroke-width="1.5"/><polygon points="646.00,218.00 653.53,222.94 646.81,226.96" fill="currentColor"/><text font-family="Times New Roman, Times, serif" style="font-family:Times New Roman,Times,serif !important;" x="545" y="550" font-size="22" >Caso 2</text><path d="M540 535L493 477" stroke="currentColor" fill="none" stroke-width="1.5"/><polygon points="493.00,477.00 501.14,480.83 495.06,485.76" fill="currentColor"/><text font-family="Times New Roman, Times, serif" style="font-family:Times New Roman,Times,serif !important;" x="195" y="690" font-size="22" >Caso 3</text><path d="M234 667L263 602" stroke="currentColor" fill="none" stroke-width="1.5"/><polygon points="263.00,602.00 263.27,611.00 256.12,607.81" fill="currentColor"/><text font-family="Times New Roman, Times, serif" style="font-family:Times New Roman,Times,serif !important;" x="440" y="452" font-size="22" transform="rotate(-45 440 452)">Región sin falla</text></svg><figcaption style="margin-top:12px;font-size:.95em;font-style:italic;color:inherit;">Diagrama del criterio del esfuerzo cortante máximo (ECM).</figcaption></figure>
Si el estado de esfuerzos queda dentro de la región sombreada, no se alcanza la falla; si queda sobre la frontera se alcanza el límite, y si queda fuera se supera dicho límite.

Para los problemas que solicitan factor de seguridad, de la misma frontera se despeja:

$$
n=\frac{S_y}{\sigma_1-\sigma_3}
$$

<a id="energia-de-deformacion"></a>
## Criterio de la energía de deformación

Se considera la descomposición de un estado triaxial en un componente hidrostático y uno de distorsión.

<div class="dec-card">
<style>
.dec-card{max-width:740px;margin:25px auto;background:#ffffff;border:1px solid #cbd5e1;border-radius:12px;padding:20px;font-family:'Segoe UI',system-ui,-apple-system,sans-serif;box-shadow:0 10px 25px rgba(15,23,42,0.08);color:#1e293b;box-sizing:border-box;text-align:left;}
.dec-title{font-size:1.15rem;font-weight:700;color:#5c1d1d;margin:0 0 4px 0;}
.dec-subtitle{font-size:0.85rem;color:#64748b;margin:0 0 14px 0;}
.dec-radio{display:none;}
.dec-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin-bottom:16px;}
@media (max-width:650px){.dec-tabs{grid-template-columns:repeat(2,1fr);}}
.dec-tab{background:#f1f5f9;border:1px solid #e2e8f0;border-radius:6px;padding:8px 4px;font-size:0.72rem;font-weight:600;color:#475569;text-align:center;cursor:pointer;transition:all 0.2s ease;user-select:none;}
.dec-tab:hover{background:#e2e8f0;color:#1e293b;}
.dec-viewport{background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:16px;min-height:300px;box-sizing:border-box;}
.dec-slide{display:none;width:100%;animation:decFade 0.3s ease-in-out;}
@keyframes decFade{from{opacity:0;transform:translateY(4px);}to{opacity:1;transform:translateY(0);}}
#dec1:checked ~ .dec-tabs label[for="dec1"],
#dec2:checked ~ .dec-tabs label[for="dec2"],
#dec3:checked ~ .dec-tabs label[for="dec3"],
#dec4:checked ~ .dec-tabs label[for="dec4"],
#dec5:checked ~ .dec-tabs label[for="dec5"]{background:#fef2f2;color:#991b1b;border-color:#ef4444;box-shadow:0 2px 5px rgba(239,68,68,0.12);}
#dec1:checked ~ .dec-viewport #dec-s1,
#dec2:checked ~ .dec-viewport #dec-s2,
#dec3:checked ~ .dec-viewport #dec-s3,
#dec4:checked ~ .dec-viewport #dec-s4,
#dec5:checked ~ .dec-viewport #dec-s5{display:block;}
.dec-svg{width:100%;height:auto;display:block;margin:0 auto 10px auto;}
.dec-note{font-size:0.85rem;color:#334155;line-height:1.55;margin:0;text-align:left;}
.dec-eq{background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;padding:10px 12px;margin:8px 0 0 0;font-size:0.9rem;line-height:1.7;text-align:left;}
.dec-table{width:100%;border-collapse:collapse;font-size:0.85rem;background:#ffffff;}
.dec-table th,.dec-table td{border:1px solid #cbd5e1;padding:6px 10px;text-align:center;}
.dec-table th{background:#fef2f2;color:#991b1b;}
.dec-card{font-family:'Times New Roman',Times,serif;--dec-text:#1e293b;--dec-muted:#64748b;--dec-title:#79251d;--dec-bg:#fff;--dec-panel:#f8fafc;--dec-border:#cbd5e1;--dec-tab:#f1f5f9;--dec-tabtext:#475569;--dec-hover:#e2e8f0;--dec-active:#fef2f2;--dec-active-text:#991b1b;--dec-active-border:#ef4444;--dec-red:#dc2626;--dec-blue:#2563eb;--dec-green:#059669;--dec-orange:#d97706;--dec-gold:#92400e;background:var(--dec-bg);color:var(--dec-text);border-color:var(--dec-border);min-width:0;}
html[data-theme="dark"] .dec-card{--dec-text:#dce2ef;--dec-muted:#b4c1d7;--dec-title:#b3d0fa;--dec-bg:#2d3045;--dec-panel:#252a3c;--dec-border:#4d566e;--dec-tab:#353b51;--dec-tabtext:#dce2ef;--dec-hover:#41495f;--dec-active:#494059;--dec-active-text:#ffb5b5;--dec-active-border:#df8c91;--dec-red:#ff8585;--dec-blue:#83b5ff;--dec-green:#65d9b1;--dec-orange:#ffc36e;--dec-gold:#f5cd79;box-shadow:none;}
.dec-card .dec-title{color:var(--dec-title)!important;}.dec-card .dec-subtitle{color:var(--dec-muted)!important;}.dec-card .dec-tab{background:var(--dec-tab);color:var(--dec-tabtext);border-color:var(--dec-border);font-family:inherit;}.dec-card .dec-tab:hover{background:var(--dec-hover);color:var(--dec-text);}
.dec-card #dec1:checked ~ .dec-tabs label[for="dec1"],.dec-card #dec2:checked ~ .dec-tabs label[for="dec2"],.dec-card #dec3:checked ~ .dec-tabs label[for="dec3"],.dec-card #dec4:checked ~ .dec-tabs label[for="dec4"],.dec-card #dec5:checked ~ .dec-tabs label[for="dec5"]{background:var(--dec-active);color:var(--dec-active-text);border-color:var(--dec-active-border);box-shadow:none;}
.dec-card .dec-viewport{background:var(--dec-panel);border-color:var(--dec-border);min-width:0;}.dec-card .dec-note{color:var(--dec-text);}.dec-card .dec-eq{background:var(--dec-bg);border-color:var(--dec-border);color:var(--dec-text);overflow-x:auto;}.dec-card .dec-table-wrap{max-width:100%;overflow-x:auto;margin-top:12px;}.dec-card .dec-table{background:var(--dec-bg);color:var(--dec-text);margin:0!important;}.dec-card .dec-table th,.dec-card .dec-table td{border-color:var(--dec-border);}.dec-card .dec-table th{background:var(--dec-tab);color:var(--dec-title);}.dec-card .dec-table td{background:var(--dec-bg);color:var(--dec-text);}.dec-card .dec-table tr:nth-child(even) td{background:var(--dec-panel);}.dec-card .dec-svg{font-family:'Times New Roman',Times,serif;overflow:visible;}
.dec-card .dec-svg text[fill="#1e293b"]{fill:var(--dec-text);}
.dec-card .dec-svg text[fill="#475569"]{fill:var(--dec-muted);}
.dec-card .dec-svg text[fill="#5c1d1d"]{fill:var(--dec-title);}
.dec-card .dec-svg text[fill="#dc2626"]{fill:var(--dec-red);}
.dec-card .dec-svg line[stroke="#dc2626"]{stroke:var(--dec-red);}.dec-card .dec-svg polygon[fill="#dc2626"]{fill:var(--dec-red);}
.dec-card .dec-svg text[fill="#2563eb"]{fill:var(--dec-blue);}
.dec-card .dec-svg line[stroke="#2563eb"]{stroke:var(--dec-blue);}.dec-card .dec-svg polygon[fill="#2563eb"]{fill:var(--dec-blue);}
.dec-card .dec-svg text[fill="#059669"]{fill:var(--dec-green);}
.dec-card .dec-svg line[stroke="#059669"]{stroke:var(--dec-green);}.dec-card .dec-svg polygon[fill="#059669"]{fill:var(--dec-green);}
.dec-card .dec-svg text[fill="#d97706"]{fill:var(--dec-orange);}
.dec-card .dec-svg line[stroke="#d97706"]{stroke:var(--dec-orange);}.dec-card .dec-svg polygon[fill="#d97706"]{fill:var(--dec-orange);}
.dec-card .dec-svg text[fill="#92400e"]{fill:var(--dec-gold);}
.dec-card .dec-svg text[fill="#854d0e"]{fill:var(--dec-gold);}
.dec-card .dec-svg text,.dec-card .dec-svg tspan{font-family:"Times New Roman",Times,serif!important;}
</style>
<input type="radio" name="dec-group" id="dec1" class="dec-radio" checked>
<input type="radio" name="dec-group" id="dec2" class="dec-radio">
<input type="radio" name="dec-group" id="dec3" class="dec-radio">
<input type="radio" name="dec-group" id="dec4" class="dec-radio">
<input type="radio" name="dec-group" id="dec5" class="dec-radio">
<h4 class="dec-title">Descomposición del Estado Triaxial: Hidrostático + Distorsión</h4>
<p class="dec-subtitle">Haz clic en las pestañas para ver cada componente y cómo se suman</p>
<div class="dec-tabs">
<label class="dec-tab" for="dec1">1. Estado triaxial</label>
<label class="dec-tab" for="dec2">2. Hidrostático</label>
<label class="dec-tab" for="dec3">3. Distorsión</label>
<label class="dec-tab" for="dec4">4. Suma completa</label>
<label class="dec-tab" for="dec5">5. Ejemplo numérico</label>
</div>
<div class="dec-viewport">
<!-- SLIDE 1: ESTADO TRIAXIAL -->
<div class="dec-slide" id="dec-s1">
<svg class="dec-svg" viewBox="0 0 550 270">
<g transform="translate(190,120)">
<polygon points="0,0 28,-24 98,-24 70,0" fill="#e5e7eb" stroke="#475569" stroke-width="1.5"/>
<rect x="0" y="0" width="70" height="70" fill="#d1d5db" stroke="#475569" stroke-width="1.5"/>
<polygon points="70,0 98,-24 98,46 70,70" fill="#9ca3af" stroke="#475569" stroke-width="1.5"/>
<line x1="84" y1="23" x2="130" y2="23" stroke="#dc2626" stroke-width="3"/>
<polygon points="136,23 124,17 124,29" fill="#dc2626"/>
<text x="142" y="28" font-size="15" font-weight="bold" fill="#dc2626">σ₁</text>
<line x1="49" y1="-12" x2="49" y2="-48" stroke="#2563eb" stroke-width="3"/>
<polygon points="49,-56 43,-44 55,-44" fill="#2563eb"/>
<text x="58" y="-50" font-size="15" font-weight="bold" fill="#2563eb">σ₂</text>
<line x1="35" y1="35" x2="0" y2="68" stroke="#059669" stroke-width="3"/>
<polygon points="-6,74 6,69 -2,61" fill="#059669"/>
<text x="-30" y="96" font-size="15" font-weight="bold" fill="#059669">σ₃</text>
</g>
<text x="260" y="250" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">σ₁ &gt; σ₂ &gt; σ₃  (esfuerzos principales)</text>
</svg>
<p class="dec-note"><strong>Estado triaxial:</strong> un elemento sometido a tres esfuerzos principales distintos. Para analizarlo, se separa en un promedio igual en las tres direcciones (que cambia el volumen) y un resto (que cambia la forma).</p>
<div class="dec-eq">σ<sub>prom</sub> = (σ₁ + σ₂ + σ₃) / 3</div>
</div>
<!-- SLIDE 2: HIDROSTATICO -->
<div class="dec-slide" id="dec-s2">
<svg class="dec-svg" viewBox="0 0 550 270">
<g transform="translate(100,120)">
<polygon points="0,0 28,-24 98,-24 70,0" fill="#e5e7eb" stroke="#475569" stroke-width="1.5"/>
<rect x="0" y="0" width="70" height="70" fill="#d1d5db" stroke="#475569" stroke-width="1.5"/>
<polygon points="70,0 98,-24 98,46 70,70" fill="#9ca3af" stroke="#475569" stroke-width="1.5"/>
<line x1="84" y1="23" x2="130" y2="23" stroke="#d97706" stroke-width="3"/>
<polygon points="136,23 124,17 124,29" fill="#d97706"/>
<text x="142" y="28" font-size="14" font-weight="bold" fill="#d97706">σ<tspan font-size="10" dy="3">prom</tspan></text>
<line x1="49" y1="-12" x2="49" y2="-48" stroke="#d97706" stroke-width="3"/>
<polygon points="49,-56 43,-44 55,-44" fill="#d97706"/>
<text x="58" y="-50" font-size="14" font-weight="bold" fill="#d97706">σ<tspan font-size="10" dy="3">prom</tspan></text>
<line x1="35" y1="35" x2="0" y2="68" stroke="#d97706" stroke-width="3"/>
<polygon points="-6,74 6,69 -2,61" fill="#d97706"/>
<text x="-40" y="96" font-size="14" font-weight="bold" fill="#d97706">σ<tspan font-size="10" dy="3">prom</tspan></text>
</g>
<text x="315" y="150" font-size="26" font-weight="bold" fill="#475569">→</text>
<g transform="translate(360,120)">
<polygon points="0,0 28,-24 98,-24 70,0" fill="none" stroke="#475569" stroke-width="1.3" stroke-dasharray="5,4"/>
<rect x="0" y="0" width="70" height="70" fill="none" stroke="#475569" stroke-width="1.3" stroke-dasharray="5,4"/>
<polygon points="70,0 98,-24 98,46 70,70" fill="none" stroke="#475569" stroke-width="1.3" stroke-dasharray="5,4"/>
</g>
<g transform="translate(379.6,134.2) scale(0.6)">
<polygon points="0,0 28,-24 98,-24 70,0" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
<rect x="0" y="0" width="70" height="70" fill="#fcd34d" stroke="#92400e" stroke-width="2"/>
<polygon points="70,0 98,-24 98,46 70,70" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
</g>
<text x="410" y="250" font-size="13" font-weight="bold" fill="#92400e" text-anchor="middle">Deformación volumétrica</text>
<text x="150" y="250" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">Componente hidrostático</text>
</svg>
<p class="dec-note"><strong>Componente hidrostático:</strong> el mismo esfuerzo σ<sub>prom</sub> en las tres direcciones. El cubo cambia de tamaño pero conserva su forma; por eso no aporta a la fluencia por distorsión (von Mises).</p>
<div class="dec-eq">u<sub>v</sub> = (1 − 2ν) / (6E) · (σ₁ + σ₂ + σ₃)²</div>
</div>
<!-- SLIDE 3: DISTORSION -->
<div class="dec-slide" id="dec-s3">
<svg class="dec-svg" viewBox="0 0 550 270">
<g transform="translate(110,120)">
<polygon points="0,0 28,-24 98,-24 70,0" fill="#e5e7eb" stroke="#475569" stroke-width="1.5"/>
<rect x="0" y="0" width="70" height="70" fill="#d1d5db" stroke="#475569" stroke-width="1.5"/>
<polygon points="70,0 98,-24 98,46 70,70" fill="#9ca3af" stroke="#475569" stroke-width="1.5"/>
<line x1="84" y1="23" x2="130" y2="23" stroke="#dc2626" stroke-width="3"/>
<polygon points="136,23 124,17 124,29" fill="#dc2626"/>
<text x="142" y="28" font-size="13" font-weight="bold" fill="#dc2626">σ₁ − σ<tspan font-size="9" dy="3">prom</tspan></text>
<line x1="49" y1="-12" x2="49" y2="-48" stroke="#2563eb" stroke-width="3"/>
<polygon points="49,-56 43,-44 55,-44" fill="#2563eb"/>
<text x="58" y="-50" font-size="13" font-weight="bold" fill="#2563eb">σ₂ − σ<tspan font-size="9" dy="3">prom</tspan></text>
<line x1="35" y1="35" x2="0" y2="68" stroke="#059669" stroke-width="3"/>
<polygon points="-6,74 6,69 -2,61" fill="#059669"/>
<text x="-60" y="96" font-size="13" font-weight="bold" fill="#059669">σ₃ − σ<tspan font-size="9" dy="3">prom</tspan></text>
</g>
<text x="345" y="150" font-size="26" font-weight="bold" fill="#475569">→</text>
<g transform="translate(380,120)">
<polygon points="0,0 28,-24 98,-24 70,0" fill="none" stroke="#475569" stroke-width="1.3" stroke-dasharray="5,4"/>
<rect x="0" y="0" width="70" height="70" fill="none" stroke="#475569" stroke-width="1.3" stroke-dasharray="5,4"/>
<polygon points="70,0 98,-24 98,46 70,70" fill="none" stroke="#475569" stroke-width="1.3" stroke-dasharray="5,4"/>
<polygon points="12,0 42,-24 112,-24 82,0" fill="#fef08a" stroke="#854d0e" stroke-width="2"/>
<polygon points="12,0 82,0 70,70 0,70" fill="#facc15" stroke="#854d0e" stroke-width="2"/>
<polygon points="82,0 112,-24 100,46 70,70" fill="#eab308" stroke="#854d0e" stroke-width="2"/>
</g>
<text x="435" y="250" font-size="13" font-weight="bold" fill="#854d0e" text-anchor="middle">Distorsión (cambio de forma)</text>
<text x="150" y="250" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">Componente de distorsión</text>
</svg>
<p class="dec-note"><strong>Componente de distorsión:</strong> lo que queda al restar el promedio a cada esfuerzo principal. Las tres diferencias suman cero, así que el volumen no cambia, solo la forma. Esta energía es la que gobierna la fluencia según von Mises.</p>
<div class="dec-eq">u<sub>d</sub> = (1 + ν) / (6E) · [ (σ₁ − σ₂)² + (σ₂ − σ₃)² + (σ₃ − σ₁)² ]</div>
</div>
<!-- SLIDE 4: SUMA COMPLETA -->
<div class="dec-slide" id="dec-s4">
<svg class="dec-svg" viewBox="0 0 560 225">
<g transform="translate(40,95) scale(0.75)">
<polygon points="0,0 28,-24 98,-24 70,0" fill="#e5e7eb" stroke="#475569" stroke-width="1.5"/>
<rect x="0" y="0" width="70" height="70" fill="#d1d5db" stroke="#475569" stroke-width="1.5"/>
<polygon points="70,0 98,-24 98,46 70,70" fill="#9ca3af" stroke="#475569" stroke-width="1.5"/>
<line x1="84" y1="23" x2="126" y2="23" stroke="#dc2626" stroke-width="3.5"/>
<polygon points="134,23 122,16 122,30" fill="#dc2626"/>
<line x1="49" y1="-12" x2="49" y2="-44" stroke="#2563eb" stroke-width="3.5"/>
<polygon points="49,-54 42,-42 56,-42" fill="#2563eb"/>
<line x1="35" y1="35" x2="2" y2="66" stroke="#059669" stroke-width="3.5"/>
<polygon points="-6,74 6,68 -3,58" fill="#059669"/>
</g>
<text x="40" y="205" font-size="13" font-weight="bold" fill="#1e293b">a) Triaxial</text>
<text x="190" y="125" font-size="30" font-weight="bold" fill="#5c1d1d">=</text>
<g transform="translate(240,95) scale(0.75)">
<polygon points="0,0 28,-24 98,-24 70,0" fill="#e5e7eb" stroke="#475569" stroke-width="1.5"/>
<rect x="0" y="0" width="70" height="70" fill="#d1d5db" stroke="#475569" stroke-width="1.5"/>
<polygon points="70,0 98,-24 98,46 70,70" fill="#9ca3af" stroke="#475569" stroke-width="1.5"/>
<line x1="84" y1="23" x2="126" y2="23" stroke="#d97706" stroke-width="3.5"/>
<polygon points="134,23 122,16 122,30" fill="#d97706"/>
<line x1="49" y1="-12" x2="49" y2="-44" stroke="#d97706" stroke-width="3.5"/>
<polygon points="49,-54 42,-42 56,-42" fill="#d97706"/>
<line x1="35" y1="35" x2="2" y2="66" stroke="#d97706" stroke-width="3.5"/>
<polygon points="-6,74 6,68 -3,58" fill="#d97706"/>
</g>
<text x="235" y="205" font-size="13" font-weight="bold" fill="#92400e">b) Hidrostático</text>
<text x="395" y="125" font-size="30" font-weight="bold" fill="#5c1d1d">+</text>
<g transform="translate(440,95) scale(0.75)">
<polygon points="0,0 28,-24 98,-24 70,0" fill="#e5e7eb" stroke="#475569" stroke-width="1.5"/>
<rect x="0" y="0" width="70" height="70" fill="#d1d5db" stroke="#475569" stroke-width="1.5"/>
<polygon points="70,0 98,-24 98,46 70,70" fill="#9ca3af" stroke="#475569" stroke-width="1.5"/>
<line x1="84" y1="23" x2="126" y2="23" stroke="#dc2626" stroke-width="3.5"/>
<polygon points="134,23 122,16 122,30" fill="#dc2626"/>
<line x1="49" y1="-12" x2="49" y2="-44" stroke="#2563eb" stroke-width="3.5"/>
<polygon points="49,-54 42,-42 56,-42" fill="#2563eb"/>
<line x1="35" y1="35" x2="2" y2="66" stroke="#059669" stroke-width="3.5"/>
<polygon points="-6,74 6,68 -3,58" fill="#059669"/>
</g>
<text x="440" y="205" font-size="13" font-weight="bold" fill="#854d0e">c) Distorsión</text>
</svg>
<p class="dec-note"><strong>Suma completa:</strong> el estado triaxial equivale al componente hidrostático (cambia el volumen) más el componente de distorsión (cambia la forma). Las energías se suman igual:</p>
<div class="dec-eq">u = u<sub>v</sub> + u<sub>d</sub><br>u = 1/(2E) · [ σ₁² + σ₂² + σ₃² − 2ν(σ₁σ₂ + σ₂σ₃ + σ₃σ₁) ]</div>
</div>
<!-- SLIDE 5: EJEMPLO NUMERICO -->
<div class="dec-slide" id="dec-s5">
<p class="dec-note"><strong>Ejemplo numérico</strong> (esfuerzos principales en MPa): σ₁ = 120, σ₂ = 60, σ₃ = 0.</p>
<div class="dec-eq">σ<sub>prom</sub> = (120 + 60 + 0) / 3 = <strong>60 MPa</strong></div>
<div class="dec-table-wrap"><table class="dec-table" style="margin-top:12px;">
<tr><th>Esfuerzo</th><th>Total</th><th>Hidrostático (σ<sub>prom</sub>)</th><th>Distorsión (resta)</th></tr>
<tr><td>σ₁</td><td>120</td><td>60</td><td>+60</td></tr>
<tr><td>σ₂</td><td>60</td><td>60</td><td>0</td></tr>
<tr><td>σ₃</td><td>0</td><td>60</td><td>−60</td></tr>
<tr><td><strong>Suma</strong></td><td>180</td><td>180</td><td><strong>0</strong></td></tr>
</table></div>
<div class="dec-eq">Las diferencias son (σ₁ − σ₂) = 60, (σ₂ − σ₃) = 60 y (σ₃ − σ₁) = −120.<br>Von Mises: σ<sub>VM</sub> = √[ (60² + 60² + 120²) / 2 ] = √10800 ≈ <strong>103.9 MPa</strong></div>
<p class="dec-note" style="margin-top:10px;">La columna de distorsión suma cero: no hay cambio de volumen. Solo ella determina σ<sub>VM</sub>; el valor de σ<sub>prom</sub> no influye.</p>
</div>
</div>
</div>


### Energía de deformación total

En los ejes principales, la energía por unidad de volumen es:

$$
u=\frac12(\sigma_1\varepsilon_1+\sigma_2\varepsilon_2+\sigma_3\varepsilon_3)
$$

Las deformaciones normales asociadas son, con $E$ módulo de elasticidad y $\mu$ coeficiente de Poisson:

$$
\begin{aligned}
\varepsilon_1&=\frac{\sigma_1-\mu\sigma_2-\mu\sigma_3}{E}\\
\varepsilon_2&=\frac{-\mu\sigma_1+\sigma_2-\mu\sigma_3}{E}\\
\varepsilon_3&=\frac{-\mu\sigma_1-\mu\sigma_2+\sigma_3}{E}
\end{aligned}
$$

Sustituyendo por partes:

$$
\begin{aligned}
E\sigma_1\varepsilon_1&=\sigma_1^2-\mu\sigma_1\sigma_2-\mu\sigma_1\sigma_3\\
E\sigma_2\varepsilon_2&=\sigma_2^2-\mu\sigma_1\sigma_2-\mu\sigma_2\sigma_3\\
E\sigma_3\varepsilon_3&=\sigma_3^2-\mu\sigma_1\sigma_3-\mu\sigma_2\sigma_3
\end{aligned}
$$

Sumando los productos:

$$
\begin{aligned}
u=\frac{1}{2E}\big[&\sigma_1^2+\sigma_2^2+\sigma_3^2\\
&-2\mu(\sigma_1\sigma_2+\sigma_2\sigma_3+\sigma_1\sigma_3)\big]
\end{aligned}
$$

### Energía de deformación volumétrica

Se considera solo el esfuerzo promedio:

$$
\bar\sigma=\frac{\sigma_1+\sigma_2+\sigma_3}{3}
$$

Para $\sigma_1=\sigma_2=\sigma_3=\bar\sigma$:

$$
u_v=\frac{3(1-2\mu)}{2E}\bar\sigma^2
$$

Sustituyendo el esfuerzo promedio:

$$
u_v=\frac{1-2\mu}{6E}(\sigma_1+\sigma_2+\sigma_3)^2
$$

### Energía de distorsión

La energía de distorsión se obtiene restando la energía volumétrica de la energía total:

$$
u_d=u-u_v
$$

Al sustituir las expresiones anteriores, los coeficientes de los términos cuadrados, con denominador común $6E$, se agrupan como:

$$
3-(1-2\mu)=2(1+\mu)
$$

Los términos mixtos se agrupan como:

$$
-6\mu-2(1-2\mu)=-2(1+\mu)
$$

Entonces:

$$
\begin{aligned}
u_d=\frac{1+\mu}{3E}\big[&\sigma_1^2+\sigma_2^2+\sigma_3^2\\
&-\sigma_1\sigma_2-\sigma_2\sigma_3-\sigma_1\sigma_3\big]
\end{aligned}
$$

Utilizando las identidades de los cuadrados de las diferencias entre esfuerzos principales:

$$
\begin{aligned}
(\sigma_1-\sigma_2)^2&=\sigma_1^2+\sigma_2^2-2\sigma_1\sigma_2\\
(\sigma_2-\sigma_3)^2&=\sigma_2^2+\sigma_3^2-2\sigma_2\sigma_3\\
(\sigma_1-\sigma_3)^2&=\sigma_1^2+\sigma_3^2-2\sigma_1\sigma_3
\end{aligned}
$$

Se obtiene finalmente:

$$
\boxed{u_d=\frac{1+\mu}{6E}\big[(\sigma_1-\sigma_2)^2+(\sigma_2-\sigma_3)^2+(\sigma_1-\sigma_3)^2\big]}
$$

<figure style="margin:24px auto;text-align:center;color:inherit;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 950 680" width="100%" style="display:block;width:100%;height:auto;margin:auto;font-family:Times New Roman,Times,serif;color:inherit" fill="currentColor"><ellipse cx="330" cy="340" rx="311.1269837220809" ry="179.62924780409972" transform="rotate(-45 330 340)" fill="currentColor" fill-opacity=".10" stroke="currentColor" stroke-width="3"/><polygon points="330,120 550,120 550,340 330,560 110,560 110,340" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="10 7"/><path d="M22 340L720 340" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M330 27L330 660" fill="none" stroke="currentColor" stroke-width="1.5" /><text x="340" y="24" font-size="25" >σ<tspan baseline-shift="sub" font-size="70%">B</tspan></text><text x="730" y="346" font-size="25" >σ<tspan baseline-shift="sub" font-size="70%">A</tspan></text><text x="320" y="112" font-size="25" text-anchor="end">S<tspan baseline-shift="sub" font-size="70%">y</tspan></text><text x="550" y="369" font-size="25" >S<tspan baseline-shift="sub" font-size="70%">y</tspan></text><text x="100" y="369" font-size="25" text-anchor="end">−S<tspan baseline-shift="sub" font-size="70%">y</tspan></text><text x="340" y="585" font-size="25" >−S<tspan baseline-shift="sub" font-size="70%">y</tspan></text><text x="235" y="397" font-size="24" transform="rotate(-45 235 397)">Región sin carga</text><path d="M330 340L485 495" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="13 7"/><text x="490" y="516" font-size="22" >Línea de carga cortante puro</text><text x="490" y="545" font-size="23" >(σ<tspan baseline-shift="sub" font-size="70%">A</tspan> = −σ<tspan baseline-shift="sub" font-size="70%">B</tspan> = τ)</text><path d="M620 590L690 590" fill="none" stroke="currentColor" stroke-width="1.5" /><text x="705" y="597" font-size="24" >ED</text><path d="M620 625L690 625" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="10 7"/><text x="705" y="632" font-size="24" >ECM</text></svg><figcaption style="margin-top:12px;font-size:.95em;font-style:italic;color:inherit;">Comparación de los criterios de energía de distorsión (ED) y esfuerzo cortante máximo (ECM).</figcaption></figure>


<figure style="margin:24px auto;text-align:center;color:inherit;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 620" width="100%" style="display:block;width:100%;height:auto;margin:auto;font-family:Times New Roman,Times,serif;color:inherit" fill="currentColor"><ellipse cx="340" cy="330" rx="304.05591591021545" ry="175.5467648994611" transform="rotate(-45 340 330)" fill="none" stroke="currentColor" stroke-width="2.5"/><polygon points="340,115 555,115 555,330 340,545 125,545 125,330" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="7 5"/><path d="M80 330L605 330" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M340 65L340 605" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M81.99999999999994 330L81.99999999999994 322" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M340 588.0L348 588.0" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M125.0 330L125.0 322" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M340 545.0L348 545.0" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M168.0 330L168.0 322" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M340 502.0L348 502.0" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M210.99999999999997 330L210.99999999999997 322" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M340 459.0L348 459.0" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M254.0 330L254.0 322" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M340 416.0L348 416.0" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M297.0 330L297.0 322" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M340 373.0L348 373.0" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M340.0 330L340.0 322" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M340 330.0L348 330.0" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M383.0 330L383.0 322" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M340 287.0L348 287.0" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M426.0 330L426.0 322" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M340 244.0L348 244.0" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M469.0 330L469.0 322" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M340 200.99999999999997L348 200.99999999999997" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M512.0 330L512.0 322" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M340 158.0L348 158.0" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M555.0 330L555.0 322" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M340 115.0L348 115.0" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M598.0 330L598.0 322" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M340 71.99999999999994L348 71.99999999999994" fill="none" stroke="currentColor" stroke-width="1.5" /><text x="320" y="52" font-size="20" >σ<tspan baseline-shift="sub" font-size="70%">2</tspan>/S<tspan baseline-shift="sub" font-size="70%">c</tspan></text><text x="612" y="335" font-size="20" >σ<tspan baseline-shift="sub" font-size="70%">1</tspan>/S<tspan baseline-shift="sub" font-size="70%">c</tspan></text><text x="315" y="348" font-size="16" >0</text><text x="310" y="110" font-size="17" >1.0</text><text x="347" y="565" font-size="17" >−1.0</text><text x="117" y="320" font-size="17" text-anchor="end">−1.0</text><text x="563" y="350" font-size="17" >1.0</text><text x="535" y="47" font-size="19" >Cortante oct.</text><path d="M525 52L505 80" stroke="currentColor" fill="none" stroke-width="1.5"/><polygon points="505.00,80.00 506.52,71.13 512.90,75.68" fill="currentColor"/><text x="160" y="290" font-size="19" >Cortante máx.</text><path d="M160 273L195 240" stroke="currentColor" fill="none" stroke-width="1.5"/><polygon points="195.00,240.00 191.79,248.41 186.42,242.71" fill="currentColor"/><circle cx="460.609756097561" cy="75.67073170731709" r="4.2" fill="var(--falla-paper, none)" stroke="currentColor" stroke-width="1.6"/><circle cx="446.1890243902439" cy="95.33536585365852" r="4.2" fill="var(--falla-paper, none)" stroke="currentColor" stroke-width="1.6"/><circle cx="526.1585365853658" cy="97.95731707317071" r="4.2" fill="var(--falla-paper, none)" stroke="currentColor" stroke-width="1.6"/><circle cx="556.310975609756" cy="113.6890243902439" r="4.2" fill="var(--falla-paper, none)" stroke="currentColor" stroke-width="1.6"/><circle cx="573.3536585365854" cy="125.48780487804879" r="4.2" fill="var(--falla-paper, none)" stroke="currentColor" stroke-width="1.6"/><circle cx="566.7987804878048" cy="154.32926829268294" r="4.2" fill="var(--falla-paper, none)" stroke="currentColor" stroke-width="1.6"/><circle cx="577.2865853658536" cy="223.8109756097561" r="4.2" fill="var(--falla-paper, none)" stroke="currentColor" stroke-width="1.6"/><circle cx="454.0548780487805" cy="99.26829268292681" r="4.2" fill="currentColor" stroke="currentColor" stroke-width="1.6"/><circle cx="561.5548780487804" cy="107.1341463414634" r="4.2" fill="currentColor" stroke="currentColor" stroke-width="1.6"/><circle cx="555.0" cy="139.90853658536585" r="4.2" fill="currentColor" stroke="currentColor" stroke-width="1.6"/><circle cx="577.2865853658536" cy="132.04268292682926" r="4.2" fill="currentColor" stroke="currentColor" stroke-width="1.6"/><circle cx="573.3536585365854" cy="149.08536585365854" r="4.2" fill="currentColor" stroke="currentColor" stroke-width="1.6"/><circle cx="594.3292682926829" cy="194.96951219512195" r="4.2" fill="currentColor" stroke="currentColor" stroke-width="1.6"/><rect x="537.890243902439" y="339.109756097561" width="8" height="8" fill="var(--falla-paper, none)" stroke="currentColor" stroke-width="1.6"/><rect x="531.3353658536586" y="352.219512195122" width="8" height="8" fill="var(--falla-paper, none)" stroke="currentColor" stroke-width="1.6"/><rect x="518.2256097560976" y="373.1951219512195" width="8" height="8" fill="var(--falla-paper, none)" stroke="currentColor" stroke-width="1.6"/><rect x="512.9817073170732" y="379.75" width="8" height="8" fill="var(--falla-paper, none)" stroke="currentColor" stroke-width="1.6"/><rect x="485.4512195121951" y="421.7012195121951" width="8" height="8" fill="var(--falla-paper, none)" stroke="currentColor" stroke-width="1.6"/><rect x="467.0975609756098" y="442.6768292682927" width="8" height="8" fill="var(--falla-paper, none)" stroke="currentColor" stroke-width="1.6"/><rect x="464.4756097560976" y="455.7865853658536" width="8" height="8" fill="var(--falla-paper, none)" stroke="currentColor" stroke-width="1.6"/><rect x="523.469512195122" y="386.3048780487805" width="8" height="8" fill="currentColor" stroke="currentColor" stroke-width="1.6"/><rect x="516.9146341463414" y="386.3048780487805" width="8" height="8" fill="currentColor" stroke="currentColor" stroke-width="1.6"/><rect x="502.4939024390244" y="407.280487804878" width="8" height="8" fill="currentColor" stroke="currentColor" stroke-width="1.6"/><rect x="492.0060975609756" y="407.280487804878" width="8" height="8" fill="currentColor" stroke="currentColor" stroke-width="1.6"/><rect x="453.9878048780488" y="446.609756097561" width="8" height="8" fill="currentColor" stroke="currentColor" stroke-width="1.6"/><text x="670" y="72" font-size="19" >Fluencia (S<tspan baseline-shift="sub" font-size="70%">c</tspan> = S<tspan baseline-shift="sub" font-size="70%">y</tspan>)</text><path d="M660 84L865 84" fill="none" stroke="currentColor" stroke-width="1.5" /><circle cx="674" cy="105" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="689" y="110" font-size="18" >Acero Ni-Cr-Mo</text><circle cx="674" cy="133" r="4" fill="currentColor" stroke="currentColor" stroke-width="1.5"/><text x="689" y="138" font-size="18" >Acero AISI 1023</text><rect x="670" y="157" width="8" height="8" fill="none" stroke="currentColor"/><text x="689" y="166" font-size="18" >Aluminio 2024-T4</text><rect x="670" y="185" width="8" height="8" fill="currentColor" stroke="currentColor"/><text x="689" y="194" font-size="18" >Aluminio 3S-H</text></svg><figcaption style="margin-top:12px;font-size:.95em;font-style:italic;color:inherit;">Comparación de los criterios de fluencia con resultados experimentales de distintos materiales.</figcaption></figure>




### Criterio de la energía de distorsión (von Mises)

Para el estado uniaxial de fluencia $(S_y,0,0)$, la expresión de energía de distorsión anterior resulta:

$$
u_{d,y}=\frac{1+\mu}{3E}S_y^2
$$

Al igualar $u_d=u_{d,y}$ se obtiene la condición de fluencia:

$$
\boxed{\sqrt{\frac{(\sigma_1-\sigma_2)^2+(\sigma_2-\sigma_3)^2+(\sigma_3-\sigma_1)^2}{2}}=S_y}
$$

Para el cálculo del factor de seguridad:

$$
n=\frac{S_y}{\sqrt{\frac{(\sigma_1-\sigma_2)^2+(\sigma_2-\sigma_3)^2+(\sigma_3-\sigma_1)^2}{2}}}
$$

<a id="esfuerzo-octaedrico"></a>
## Criterio del esfuerzo octaédrico

<figure style="margin:24px auto;text-align:center;color:inherit"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 770" width="100%" role="img" aria-label="Esfuerzos normal y cortante octaédricos." style="display:block;width:100%;height:auto;max-width:560px;margin:0 auto;font-family:'Times New Roman',Times,serif;color:inherit"><g fill="currentColor" stroke-linejoin="round" stroke-linecap="round"><polygon points="350,155 58,405 235,535" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="2.6"/><polygon points="350,155 235,535 635,480" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2.6"/><polygon points="58,405 235,535 345,730" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="2.6"/><polygon points="235,535 635,480 345,730" fill="currentColor" fill-opacity="0.19" stroke="currentColor" stroke-width="2.6"/><path d="M460 350L350 155" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="16 10"/><path d="M460 350L58 405" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="16 10"/><path d="M460 350L635 480" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="16 10"/><path d="M460 350L345 730" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="16 10"/><path d="M350 144L350 65" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="350.00,65.00 345.00,77.00 355.00,77.00" fill="currentColor"/><text font-family="Times New Roman, Times, serif" stroke="none" x="350" y="44" font-size="25" text-anchor="middle" font-style="italic">σ<tspan baseline-shift="sub" font-size="17">2</tspan></text><path d="M646 480L723 480" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="723.00,480.00 711.00,475.00 711.00,485.00" fill="currentColor"/><text font-family="Times New Roman, Times, serif" stroke="none" x="735" y="490" font-size="25" text-anchor="start" font-style="italic">σ<tspan baseline-shift="sub" font-size="17">1</tspan></text><path d="M216 550L152 608" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="152.00,608.00 164.25,603.65 157.53,596.24" fill="currentColor"/><text font-family="Times New Roman, Times, serif" stroke="none" x="111" y="635" font-size="25" text-anchor="start" font-style="italic">σ<tspan baseline-shift="sub" font-size="17">3</tspan></text><path d="M252 337L166 237" fill="none" stroke="currentColor" stroke-width="4"/><polygon points="166.00,237.00 170.03,249.36 177.62,242.84" fill="currentColor"/><text font-family="Times New Roman, Times, serif" stroke="none" x="109" y="221" font-size="25" text-anchor="start" font-style="italic">σ<tspan baseline-shift="sub" font-size="17">av</tspan></text><path d="M252 337L190 418" fill="none" stroke="currentColor" stroke-width="4"/><polygon points="190.00,418.00 201.26,411.51 193.32,405.43" fill="currentColor"/><text font-family="Times New Roman, Times, serif" stroke="none" x="152" y="446" font-size="25" text-anchor="start" font-style="italic">τ<tspan baseline-shift="sub" font-size="17">oct</tspan></text></g></svg><figcaption style="margin-top:12px;font-family:'Times New Roman',Times,serif;font-size:0.95em;font-style:italic;color:inherit">Esfuerzos normal y cortante octaédricos.</figcaption></figure>

Figura 9: Plano octaédrico y esfuerzos asociados en el espacio de esfuerzos principales.

El esfuerzo cortante octaédrico se expresa mediante:

$$
\tau_{oct}=\frac13\sqrt{(\sigma_1-\sigma_2)^2+(\sigma_2-\sigma_3)^2+(\sigma_3-\sigma_1)^2}
$$

Para el ensayo de fluencia uniaxial:

$$
\sigma_1=S_y,\qquad\sigma_2=\sigma_3=0
$$

$$
\tau_{oct,y}=\frac{\sqrt2}{3}S_y
$$

Por tanto, la condición de falla es:

$$
\boxed{\sqrt{\frac{(\sigma_1-\sigma_2)^2+(\sigma_2-\sigma_3)^2+(\sigma_3-\sigma_1)^2}{2}}\geq S_y}
$$