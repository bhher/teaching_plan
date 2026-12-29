/* ============================================================
   [파일 역할] 할 일 목록의 "완료 체크박스" 동작
   - 체크하면 완료, 체크를 풀면 진행 중으로 바뀌고 DB 에 저장됩니다.
   - 페이지 이동/새로고침 없이 fetch(비동기 요청)로 서버에 알리고,
     서버가 돌려준 결과(JSON)로 배지와 제목 모양만 바꿉니다.
   - 새로고침해도 DB 에 저장되어 있으므로 상태가 유지됩니다.
   ============================================================ */

// 목록에 있는 모든 체크박스에 "값이 바뀌었을 때" 동작을 연결
document.querySelectorAll('.todo-check').forEach(function (checkbox) {
    checkbox.addEventListener('change', async function () {
        const row = checkbox.closest('tr');       // 이 체크박스가 속한 줄
        const checked = checkbox.checked;         // 체크했으면 true
        checkbox.disabled = true;                 // 처리 중 중복 클릭 방지

        try {
            // POST /todos/{id}/toggle?checked=true|false
            const response = await fetch(checkbox.dataset.url + '?checked=' + checked, { method: 'POST' });
            if (!response.ok) {
                throw new Error('서버 오류');
            }
            const result = await response.json();
            updateRow(row, result);
        } catch (error) {
            // 실패하면 체크 상태를 원래대로 되돌리고 안내
            checkbox.checked = !checked;
            alert('상태를 변경하지 못했습니다. 잠시 후 다시 시도해 주세요.');
        } finally {
            checkbox.disabled = false;
        }
    });
});

// 서버가 알려 준 결과대로 한 줄의 화면을 갱신
function updateRow(row, result) {
    // 1) 진행 상태 배지 (대기/진행 중/완료)
    const statusBadge = row.querySelector('.status-badge');
    statusBadge.className = 'badge status-badge ' + result.statusBadge;
    statusBadge.textContent = result.statusLabel;

    // 2) 마감 상태 배지 : 지연, 오늘 마감일 때만 보이고 정상, 완료는 숨김
    const dueBadge = row.querySelector('.due-badge');
    dueBadge.className = 'badge due-badge ms-1 ' + result.dueBadge;
    dueBadge.textContent = result.dueLabel;
    const showDue = result.dueState === 'OVERDUE' || result.dueState === 'TODAY';
    dueBadge.classList.toggle('d-none', !showDue);

    // 3) 제목 : 완료되면 취소선
    row.querySelector('.todo-title').classList.toggle('is-done', result.done);

    // 4) 지연된 줄 배경
    row.classList.toggle('row-overdue', result.dueState === 'OVERDUE');
}
