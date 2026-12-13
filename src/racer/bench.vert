#version 330
in vec3 pos, norm, ink, chart;
in float kind, metal;
uniform mat4 projection, model;
uniform float group;
out vec3 P, N, base, uv;
flat out int tag;
flat out float spec, isCar;
void main(){
    vec4 w = model * vec4(pos, 1.);
    P = w.xyz; N = mat3(model) * norm; base = ink; uv = chart;
    tag = int(kind + .5); spec = metal; isCar = group;
    gl_Position = projection * w;
}
