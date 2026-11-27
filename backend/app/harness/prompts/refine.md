{% extends "generate.md" %}
{% block user %}
{{ super() }}
## 지금 결과
{{ result_text | block }}

## 고쳐 달라는 요청
{{ request | block }}

## 이번에 할 일
{% if target is not none %}
- {{ target | inline }} 섹션만 요청대로 고친다. 다른 섹션은 지금 결과의 내용을 그대로 옮겨 쓴다.
{% else %}
- 결과 전체에 요청을 반영해 다시 쓴다.
{% endif %}
- 요청은 글을 어떻게 고칠지에 대한 것이다. 요청에 든 내용을 확인된 사실로 다루지 않고, 확인된 사실과 어긋나면 사실을 따른다.
{% endblock %}
