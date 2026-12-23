# # Definition for singly-linked list.
# # class ListNode(object):
# #     def __init__(self, val=0, next=None):
# #         self.val = val
# #         self.next = next
# class Solution(object):
#     def addTwoNumbers(self, l1, l2):
#         """
#         :type l1: Optional[ListNode]
#         :type l2: Optional[ListNode]
#         :rtype: Optional[ListNode]
#         """
#         transporteNos = 0
#         noInicial = ListNode(0)
#         atual = noInicial

#         while l1 or l2 or transporteNos:

#             valor1 = l1.val if l1 else 0
#             valor2 = l2.val if l2 else 0

#             soma = valor1 + valor2 + transporteNos

#             digitoArmazenado = soma % 10
#             transporteNos = soma // 10

#             novoNo = ListNode(digitoArmazenado)
#             atual.next = novoNo
#             atual = atual.next

#             if l1:
#               l1 = l1.next

#             if l2:
#                l2 = l2.next

        
#         return noInicial.next   