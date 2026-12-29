"""검증 실습용 코드. 요구사항과 비교해 문제를 찾는다."""

inquiries = []

def create_inquiry(title, content):
    inquiries.append({"title": title, "content": content})
    return True

def list_inquiries():
    return inquiries

if __name__ == "__main__":
    create_inquiry("  ", "내용")
    create_inquiry("배송 문의", "택배가 오지 않았습니다.")
    print(list_inquiries())
